import React, { useState } from "react";
import { useGetAllCategories } from "../../hooks/useGetAllCategories";
import { useGetAllProducts } from "../../hooks/useGetAllProducts";
import { formatPrice } from "../../utils/formatPrice";
import { getFileImageUrl } from "../../services/ApiService";
import { data } from "react-router";
import ProductCreate from "./ProductCreate";
import { useNavigate } from "react-router-dom";
import TrashIcon from "../../assets/Icon/TrashIcon";
import useDeleteProduct from "../../hooks/useDeleteProduct";
import useUpdateProduct from "../../hooks/useUpdateProduct";

function Product() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); // Số sản phẩm hiển thị mỗi trang
  const { data: categories, loading: categoriesLoading } = useGetAllCategories();
  const { data: products, isLoading, error } = useGetAllProducts();
  const { data, isError, mutate: onDelete } = useDeleteProduct();
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = React.useState(null);
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [deleteError, setDeleteError] = React.useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState(null);
  const [editVariants, setEditVariants] = useState([]);
  const [editMainImage, setEditMainImage] = useState(null);
  const [editImages, setEditImages] = useState([]);
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");
  const { mutate: updateProduct } = useUpdateProduct();

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
    setDeleteError("");
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    setIsDeleting(true);
    onDelete(deleteId, {
      onSuccess: () => {
        setIsDeleting(false);
        setShowDeleteModal(false);
        setDeleteId(null);
      },
      onError: (err) => {
        setIsDeleting(false);
        setDeleteError(err?.response?.data?.message || "Xóa thất bại");
      },
    });
  };

  // Open edit modal and prefill form
  const handleEdit = (product) => {
    setEditProduct(product);
    setEditForm({
      name: product.name || "",
      description: product.description || "",
      category_id: product.categoryId || "",
      price: product.price || "",
      stock: product.stock ?? true,
      images: [],
    });
    setEditVariants(
      product.productVariants?.map((v) => ({
        size: v.size || "",
        quantity: v.quantity || "",
      })) || [{ size: "", quantity: "" }]
    );
    setEditMainImage(null);
    setEditImages([]);
    setEditError("");
    setShowEditModal(true);
  };

  // Edit form handlers
  const handleEditChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      if (name === "mainImage") {
        setEditMainImage(files[0]);
      } else if (name === "images") {
        setEditImages(files);
      }
    } else if (type === "checkbox") {
      setEditForm({ ...editForm, [name]: checked });
    } else {
      setEditForm({ ...editForm, [name]: value });
    }
  };

  const handleEditVariantChange = (idx, e) => {
    const { name, value } = e.target;
    const updated = editVariants.map((v, i) =>
      i === idx ? { ...v, [name]: value } : v
    );
    setEditVariants(updated);
  };

  const addEditVariant = () => {
    setEditVariants([...editVariants, { size: "", quantity: "" }]);
  };

  const removeEditVariant = (idx) => {
    setEditVariants(editVariants.filter((_, i) => i !== idx));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError("");
    const formData = new FormData();
    formData.append("name", editForm.name);
    formData.append("description", editForm.description);
    formData.append("category_id", editForm.category_id);
    formData.append("price", editForm.price);
    formData.append("stock", editForm.stock ? "true" : "false");
    formData.append(
      "variants",
      JSON.stringify(editVariants.filter((v) => v.size && v.quantity))
    );
    if (editMainImage) {
      formData.append("mainImage", editMainImage);
    }
    if (editImages && editImages.length > 0) {
      for (let i = 0; i < editImages.length; i++) {
        formData.append("images", editImages[i]);
      }
    }
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setEditError("Không tìm thấy accessToken. Vui lòng đăng nhập lại.");
        setEditLoading(false);
        return;
      }
      updateProduct(
        { id: editProduct.id, ProductData: formData },
        {
          onSuccess: () => {
            setShowEditModal(false);
            setEditProduct(null);
            setEditLoading(false);
          },
          onError: (err) => {
            setEditError(
              err?.response?.data?.message || err.message || "Lỗi cập nhật sản phẩm"
            );
            setEditLoading(false);
          },
        }
      );
    } catch (err) {
      setEditError(err.message || "Lỗi cập nhật sản phẩm");
      setEditLoading(false);
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  // Lọc sản phẩm theo category
  const filteredProducts = selectedCategory
    ? products?.data?.data?.filter(
        (product) => product.categoryId === selectedCategory
      )
    : products?.data?.data;

  // Reset về trang đầu khi thay đổi filter
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  // Tính toán pagination
  const totalProducts = filteredProducts?.length || 0;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = filteredProducts?.slice(startIndex, endIndex) || [];

  // Thông tin hiển thị
  const displayStart = totalProducts > 0 ? startIndex + 1 : 0;
  const displayEnd = Math.min(startIndex + itemsPerPage, totalProducts);

  // Pagination handlers
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="p-0 sm:p-8 w-full min-h-[calc(100vh-64px)] flex flex-col bg-gray-50">
      <div className="mb-8 flex flex-col sm:flex-row sm:justify-between items-center gap-4 w-full">
        {/* Filter category góc trái */}
        <div className="w-full sm:w-auto">
          <select
            className="border rounded p-2"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="">Tất cả danh mục</option>
            {!categoriesLoading &&
              categories?.data?.data?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
          </select>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight drop-shadow text-center sm:text-left">
          Danh sách sản phẩm
        </h1>
        <button
          className="bg-gray-800 text-white px-8 py-3 font-extrabold rounded-2xl text-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 tracking-wider"
          onClick={() => navigate("/dashboard/product/create")}
        >
          <span className="mr-2 text-2xl align-middle">＋</span> Thêm sản phẩm
        </button>
      </div>

      {/* Thông tin hiển thị và số lượng sản phẩm */}
      <div className="mb-4 flex flex-col sm:flex-row sm:justify-between items-center gap-2 text-sm text-gray-600">
        <div>
          Hiển thị {displayStart}-{displayEnd} trong {totalProducts} sản phẩm
          {selectedCategory && (
            <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
              Danh mục: {categories?.data?.data?.find(cat => cat.id === selectedCategory)?.name}
            </span>
          )}
        </div>
        <div className="text-xs text-gray-500">
          Trang {currentPage} / {totalPages}
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        {currentProducts &&
          currentProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-row items-center border border-gray-100 rounded-xl p-2 shadow-sm bg-white hover:shadow-md transition-shadow group w-full min-h-[56px]"
              onClick={() => handleEdit(product)}
              style={{ cursor: "pointer" }}
            >
              <div className="w-14 h-14 flex-shrink-0 mr-3 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center border border-gray-200">
                {product.images && product.mainImage ? (
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <span className="text-gray-400 text-xs">No image</span>
                )}
              </div>
              <div className="flex-1 min-w-0 w-full flex flex-row items-center gap-2">
                <div className="flex-1 min-w-0">
                  <h2 className="text-base font-bold mb-0.5 text-gray-800 truncate">
                    {product.name}
                  </h2>
                  <p
                    className="text-gray-500 mb-0.5 truncate text-xs"
                    title={product.description}
                  >
                    {product.description?.split(" ").slice(0, 10).join(" ")}
                    {product.description &&
                      product.description.split(" ").length > 10 &&
                      "..."}
                  </p>
                  <div className="flex flex-wrap gap-2 items-center mb-0.5">
                    <span className="text-sm font-extrabold text-gray-800">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-semibold">
                      Kho:{" "}
                      {product.productVariants?.reduce(
                        (sum, v) => sum + (v.quantity || 0),
                        0
                      )}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-semibold">
                      Size:{" "}
                      {product.productVariants?.map((v) => v.size).join(", ")}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-semibold">
                      Danh mục: {product.categoryId}
                    </span>
                  </div>
                </div>
                <button
                  className="ml-2 text-white bg-red-500 hover:bg-red-600 flex items-center gap-1 px-3 py-1 rounded-lg font-bold shadow transition text-xs"
                  title="Xóa sản phẩm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(product.id);
                  }}
                >
                  <TrashIcon />
                  <span className="hidden md:inline">Xóa</span>
                </button>
              </div>
            </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            Trang {currentPage} / {totalPages}
          </div>
          
          <div className="flex items-center gap-2">
            {/* Previous Button */}
            <button
              onClick={handlePrevious}
              disabled={currentPage === 1}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentPage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              ← Trước
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // Hiển thị tối đa 5 trang: first, prev, current, next, last
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        page === currentPage
                          ? 'bg-blue-600 text-white'
                          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                } else if (
                  page === currentPage - 2 ||
                  page === currentPage + 2
                ) {
                  return (
                    <span key={page} className="px-2 text-gray-400">
                      ...
                    </span>
                  );
                }
                return null;
              })}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                currentPage === totalPages
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Sau →
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {totalProducts === 0 && (
        <div className="text-center py-12 text-gray-500">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium mb-2">Không có sản phẩm nào</h3>
          <p className="text-sm">
            {selectedCategory 
              ? 'Không tìm thấy sản phẩm trong danh mục này' 
              : 'Chưa có sản phẩm nào được tạo'
            }
          </p>
        </div>
      )}

      {/* Modal xác nhận xóa */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm relative animate-fadeIn border-t-8 border-red-500">
            <h2 className="text-xl font-bold mb-4 text-red-600 text-center">
              Xác nhận xóa
            </h2>
            <p className="text-gray-700 text-center">
              Bạn có chắc chắn muốn xóa sản phẩm này?
            </p>
            {deleteError && (
              <div className="text-red-500 text-sm mt-2 text-center font-semibold">
                {deleteError}
              </div>
            )}
            <div className="flex justify-end gap-2 mt-6">
              <button
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold"
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
              >
                Hủy
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-semibold shadow"
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Đang xóa..." : "Xóa"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal chỉnh sửa sản phẩm */}
      {showEditModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={() => setShowEditModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-xl relative animate-fadeIn border-t-8 border-blue-500"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4 text-blue-600 text-center">
              Chỉnh sửa sản phẩm
            </h2>
            {editError && (
              <div className="text-red-500 text-sm mb-2 text-center font-semibold">
                {editError}
              </div>
            )}
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <input
                name="name"
                value={editForm?.name || ""}
                onChange={handleEditChange}
                placeholder="Tên sản phẩm"
                className="w-full border p-2 rounded"
                required
              />
              <input
                name="description"
                value={editForm?.description || ""}
                onChange={handleEditChange}
                placeholder="Mô tả"
                className="w-full border p-2 rounded"
                required
              />
              <select
                name="category_id"
                value={editForm?.category_id || ""}
                onChange={handleEditChange}
                className="w-full border p-2 rounded"
                required
              >
                <option value="">Chọn danh mục</option>
                {!categoriesLoading &&
                  categories?.data?.data?.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
              </select>
              <input
                name="price"
                type="number"
                value={editForm?.price || ""}
                onChange={handleEditChange}
                placeholder="Giá"
                className="w-full border p-2 rounded"
                required
              />
              <label className="flex items-center gap-2">
                <input
                  name="stock"
                  type="checkbox"
                  checked={editForm?.stock}
                  onChange={handleEditChange}
                />
                Còn hàng
              </label>
              {/* Variants */}
              <div>
                <div className="font-semibold mb-1"> Size, số lượng:</div>
                {editVariants.map((variant, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input
                      name="size"
                      value={variant.size}
                      onChange={(e) => handleEditVariantChange(idx, e)}
                      placeholder="Size (VD: S, M, L)"
                      className="border p-2 rounded w-1/2"
                      required
                    />
                    <input
                      name="quantity"
                      type="number"
                      value={variant.quantity}
                      onChange={(e) => handleEditVariantChange(idx, e)}
                      placeholder="Số lượng"
                      className="border p-2 rounded w-1/2"
                      required
                    />
                    {editVariants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEditVariant(idx)}
                        className="text-red-500"
                      >
                        X
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addEditVariant}
                  className="text-blue-500 underline text-sm"
                >
                  + Thêm trường
                </button>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="mainImageEdit" className="mb-0">
                  Chọn ảnh chính:
                </label>
                <input
                  id="mainImageEdit"
                  name="mainImage"
                  type="file"
                  onChange={handleEditChange}
                  accept="image/*"
                />
              </div>
              <div className="flex items-center gap-2">
                <p>Chọn ảnh phụ: </p>
                <input
                  name="images"
                  type="file"
                  multiple
                  onChange={handleEditChange}
                  className="p-3 "
                  accept="image/*"
                />
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold"
                  onClick={() => setShowEditModal(false)}
                  disabled={editLoading}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 font-semibold shadow"
                  disabled={editLoading}
                >
                  {editLoading ? "Đang cập nhật..." : "Cập nhật"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
