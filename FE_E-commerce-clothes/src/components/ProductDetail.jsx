import React, { useContext, useEffect, useState } from "react";
import { renderStars } from "../helpers/renderStars";
import Button from "./Button";
import ProductGrid from "./ProductGrid";
import { AppContext } from "../Context/ContextData";
import { useParams } from "react-router";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { useGetProductById } from "../hooks/useGetProductById";
import { useGetAllProducts } from "../hooks/useGetAllProducts";
import useAddCartItem from "../hooks/useAddCartItem";
import { addCartItem } from "../services/ApiService";
import { QueryClient } from "@tanstack/react-query";

function ProductDetail() {
  const [sizeActive, setSizeActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [mainImg, setMainImg] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { id } = useParams(); //lấy id của sản phẩm trên url
  const { data, isPending, isError, error } = useGetProductById(id);
  const detailProduct = data?.data.data || {};
  const { mutate: mutateAddCartItem, isLoading: isAddingCartItem } =
    useAddCartItem();
  const { data: allProductData, isPending: allProductPending } =
    useGetAllProducts();
  const productListData = allProductData?.data.data || [];

  const { refetchCart } = useContext(AppContext);

  const userId = localStorage.getItem("userId");
  const cartId = localStorage.getItem("cartId");

  const listSize = ["S", "M", "L", "XL", "XXL"];

  // Gen random các gợi ý sản phẩn
  const sliceNumberStart = 1;
  const sliceNumberEnd = parseInt(sliceNumberStart) + 4;

  const handleAddToCart = () => {
    if (!userId) {
      alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng.");
      return;
    }

    if (quantity <= 0) {
      alert("Số lượng sản phẩm phải lớn hơn 0.");
    }

    const formData = new FormData();
    formData.append("productId", id);
    formData.append("quantity", quantity);
    formData.append("price", detailProduct.price);
    formData.append("cartId", cartId);
    formData.append("size", listSize[sizeActive]);

    try {
      mutateAddCartItem(formData);

      alert("Sản phẩm đã được thêm vào giỏ hàng.");
    } catch (error) {
      console.error("Error adding item to cart:", error);
      alert("Đã có lỗi xảy ra khi thêm sản phẩm vào giỏ hàng.");
    }
  };

  useEffect(() => {
    if (detailProduct) {
      setMainImg(detailProduct.mainImage);
      setCurrentImageIndex(0);
    }
  }, [detailProduct]);

  // Tạo danh sách ảnh với ảnh chính ở đầu
  const allImages = React.useMemo(() => {
    if (!detailProduct?.mainImage || !detailProduct?.images) return [];
    
    // Đảm bảo mainImage luôn ở đầu danh sách và không bị trùng lặp
    const otherImages = detailProduct.images.filter(img => img !== detailProduct.mainImage);
    return [detailProduct.mainImage, ...otherImages];
  }, [detailProduct?.mainImage, detailProduct?.images]);

  const handleImageClick = (image, index) => {
    // Chỉ thay đổi ảnh chính, không thay đổi vị trí cuộn của danh sách ảnh phụ
    setMainImg(image);
  };

  const handleScrollUp = () => {
    if (currentImageIndex > 0) {
      const newIndex = currentImageIndex - 1;
      setCurrentImageIndex(newIndex);
      // Không thay đổi ảnh chính, chỉ cuộn danh sách ảnh phụ
    }
  };

  const handleScrollDown = () => {
    if (currentImageIndex < allImages.length - 3) {
      const newIndex = currentImageIndex + 1;
      setCurrentImageIndex(newIndex);
      // Không thay đổi ảnh chính, chỉ cuộn danh sách ảnh phụ
    }
  };

  return (
    <div className="container mx-auto p-4">
      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Section: Images */}
        <div className="flex gap-4">
          {isPending ? (
            <div className="flex flex-col gap-2">
              <div className="w-[150px] h-[160px] bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="w-[150px] h-[160px] bg-gray-200 rounded-lg animate-pulse"></div>
              <div className="w-[150px] h-[160px] bg-gray-200 rounded-lg animate-pulse"></div>
            </div>
          ) : (
            allImages.length > 0 && (
              <div className="flex flex-col justify-start">
                {/* Container cho ảnh phụ với chiều cao cố định */}
                <div className="h-[500px] flex flex-col justify-between">
                  {/* Nút cuộn lên */}
                  <div className="flex justify-center">
                    {currentImageIndex > 0 ? (
                      <button
                        onClick={handleScrollUp}
                        className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 hover:shadow-md active:scale-95"
                      >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </button>
                    ) : (
                      <div className="w-9 h-9"></div> // Placeholder để giữ khoảng cách
                    )}
                  </div>
                  
                  {/* Danh sách ảnh phụ (hiển thị 3 ảnh) */}
                  <div className="h-[436px] overflow-hidden">
                    <div 
                      className="flex flex-col gap-2 transition-transform duration-500 ease-in-out"
                      style={{ 
                        transform: `translateY(-${currentImageIndex * 152}px)` // 140px height + 12px gap
                      }}
                    >
                      {allImages.map((image, index) => (
                        <LazyLoadImage
                          key={index}
                          src={image}
                          onClick={() => handleImageClick(image, index)}
                          alt={`Thumbnail ${index + 1}`}
                          className={`border rounded-lg cursor-pointer w-[150px] h-[140px] object-cover transition-all duration-300 ease-in-out hover:scale-105 transform ${
                            image === mainImg 
                              ? 'border-black border-2 shadow-lg scale-105' 
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Nút cuộn xuống */}
                  <div className="flex justify-center">
                    {currentImageIndex < allImages.length - 3 ? (
                      <button
                        onClick={handleScrollDown}
                        className="p-2 hover:bg-gray-100 rounded-full transition-all duration-200 hover:shadow-md active:scale-95"
                      >
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    ) : (
                      <div className="w-9 h-9"></div> // Placeholder để giữ khoảng cách
                    )}
                  </div>
                </div>
              </div>
            )
          )}
          {isPending ? (
            <div className="w-full h-[500px] bg-gray-200 rounded-lg animate-pulse"></div>
          ) : (
            mainImg && (
              <div className="border rounded-lg mb-4 w-full h-[500px] overflow-hidden">
                <LazyLoadImage
                  src={mainImg}
                  alt="Product Image"
                  className="rounded-lg w-full h-full object-cover transition-all duration-500 ease-in-out"
                />
              </div>
            )
          )}
        </div>

        {/* Right Section: Product Details */}
        <div>
          {isPending ? (
            <>
              <div className="w-1/2 h-6 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/4 h-5 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/3 h-8 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-full h-12 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/4 h-5 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/3 h-8 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-full h-12 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/4 h-5 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/3 h-8 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-full h-12 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
              <div className="w-1/4 h-5 bg-gray-200 rounded-lg animate-pulse mb-4"></div>
            </>
          ) : (
            <>
              <div>
                {detailProduct && detailProduct.name && (
                  <h1 className="text-2xl font-bold mb-2">
                    {detailProduct.name}
                  </h1>
                )}
                <div className="flex items-center mb-4">
                  {renderStars(4.5, 19, 17)}
                  <span className="ml-2 text-gray-500 text-sm">4.5/5</span>
                </div>
                <div className="mb-4">
                  {detailProduct && detailProduct.price && (
                    <span className="text-2xl font-bold text-black">
                      ${detailProduct.price}
                    </span>
                  )}
                  <span className="text-gray-500 line-through ml-2">$300</span>
                  <span className="text-red-500 ml-2">-40%</span>
                </div>
                <p className="text-gray-700 mb-4">
                  {detailProduct.description}
                </p>

                {/* Select Size */}
                <div className="mb-4">
                  <h3 className="font-bold mb-2">Choose Size</h3>
                  <div className="flex space-x-2">
                    {listSize.map((item, index) =>
                      sizeActive == index ? (
                        <button className="px-4 py-2 border rounded-lg bg-black text-white">
                          {item}
                        </button>
                      ) : (
                        <button
                          onClick={() => setSizeActive(index)}
                          className="px-4 py-2 border rounded-lg"
                        >
                          {item}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Select quantity */}
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-2">
                    <button
                      className={`px-2 py-1 border rounded ${
                        quantity <= 1
                          ? "opacity-75 cursor-not-allowed"
                          : "bg-white"
                      }`}
                      disabled={quantity <= 1}
                      onClick={() => {
                        quantity == 1
                          ? setQuantity(1)
                          : setQuantity(quantity - 1);
                      }}
                    >
                      -
                    </button>
                    <span className="px-4">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-2 py-1 border rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div onClick={handleAddToCart}>
                  <Button>
                    {isAddingCartItem ? "Đang thêm..." : "Thêm vào giỏ hàng"}
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <h1 className="mt-[72px] font-extrabold text-[48px] mb-[55px] flex justify-center leading-[58px] font-[Integral]">
        YOU MIGHT ALSO LIKE
      </h1>
      <ProductGrid
        category={"sell"}
        isPending={allProductPending}
        listProducts={productListData}
        className={"md:grid-cols-4 "}
        sliceNumberStart={sliceNumberStart}
        sliceNumberEnd={sliceNumberEnd}
      />
    </div>
  );
}

export default ProductDetail;
