import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useGetAllCategories } from "../../hooks/useGetAllCategories";
import { createProduct } from "../../services/ApiService";

function ProductCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    category_id: "",
    price: "",
    stock: true,
    images: [],
  });
  const [mainImage, setMainImage] = useState(null);
  const [variants, setVariants] = useState([{ size: "", quantity: "" }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const {data: categories, loading: categoriesLoading} = useGetAllCategories();

  // Hàm xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      if (name === "mainImage") {
        setMainImage(files[0]); // Lưu file mainImage vào state mainImage
      } else if (name === "images") {
        setForm({ ...form, images: files });
      }
    } else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleVariantChange = (idx, e) => {
    const { name, value } = e.target;
    const updated = variants.map((v, i) =>
      i === idx ? { ...v, [name]: value } : v
    );
    setVariants(updated);
  };

  const addVariant = () => {
    setVariants([...variants, { size: "", quantity: "" }]);
  };

  const removeVariant = (idx) => {
    setVariants(variants.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("category_id", form.category_id);
    formData.append("price", form.price);
    formData.append("stock", form.stock ? "true" : "false");
    // Đóng gói variants thành JSON string
    formData.append(
      "variants",
      JSON.stringify(variants.filter((v) => v.size && v.quantity))
    );

    if (mainImage) {
      formData.append("mainImage", mainImage);
    }

    if (form.images && form.images.length > 0) {
      for (let i = 0; i < form.images.length; i++) {
        formData.append("images", form.images[i]);
      }
    }
    // Log dữ liệu gửi đi để debug
    console.log("FormData gửi đi:");
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setError("Không tìm thấy accessToken. Vui lòng đăng nhập lại.");
        setLoading(false);
        return;
      }

      const response = await createProduct(formData);

      // const response = await axios.post(
      //   "http://localhost:8080/api/product",
      //   formData,
      //   {
      //     headers: {
      //       Authorization: `Bearer ${token}`,
      //     },
      //   }
      // );
      console.log("Tạo sản phẩm thành công:", response.data);
      alert("Tạo sản phẩm thành công!");
      setSuccess("Tạo sản phẩm thành công!");
      setTimeout(() => {
        setSuccess("");
        navigate("/dashboard/product");
      }, 1500);
    } catch (err) {
      console.error("Lỗi tạo sản phẩm:", err);
      setError(
        err.response?.data?.message || err.message || "Error creating product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Thêm sản phẩm mới</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      {success && (
        <div className="text-green-600 font-semibold mb-2">{success}</div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Tên sản phẩm"
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Mô tả"
          className="w-full border p-2 rounded"
          required
        />
        {/* <input
          name="category_id"
          value={form.category_id}
          onChange={handleChange}
          placeholder="Category ID"
          className="w-full border p-2 rounded"
          required
        /> */}
        <select 
        name="category_id" 
        value={form.category_id}
        onChange={handleChange}
        className="w-full border p-2 rounded"
        required
        >
          <option value="">Chọn danh mục</option>
          {!categoriesLoading &&
            categories?.data?.data?.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>))}
        </select>
        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Giá"
          className="w-full border p-2 rounded"
          required
        />
        <label className="flex items-center gap-2">
          <input
            name="stock"
            type="checkbox"
            checked={form.stock}
            onChange={handleChange}
          />
          Còn hàng
        </label>
        {/* Variants */}
        <div>
          <div className="font-semibold mb-1"> Size, số lượng:</div>
          {variants.map((variant, idx) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input
                name="size"
                value={variant.size.toUpperCase()}
                onChange={(e) => handleVariantChange(idx, e)}
                placeholder="Size (VD: S, M, L)"
                className="border p-2 rounded w-1/2"
                required
              />
              <input
                name="quantity"
                type="number"
                value={variant.quantity}
                onChange={(e) => handleVariantChange(idx, e)}
                placeholder="Số lượng"
                className="border p-2 rounded w-1/2"
                required
              />
              {variants.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeVariant(idx)}
                  className="text-red-500"
                >
                  X
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addVariant}
            className="text-blue-500 underline text-sm"
          >
            + Thêm trường
          </button>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="mainImage" className="mb-0">
            Chọn ảnh chính:
          </label>
          <input
            id="mainImage"
            name="mainImage"
            type="file"
            onChange={handleChange}
            // className="w-full"
            accept="image/*"
          />
        </div>

        <div className="flex items-center gap-2">
          <p>Chọn ảnh phụ: </p>
          <input
            name="images"
            type="file"
            multiple
            onChange={handleChange}
            className="p-3 "
            accept="image/*"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? "Đang tạo..." : "Tạo sản phẩm"}
        </button>
      </form>
    </div>
  );
}

export default ProductCreate;
