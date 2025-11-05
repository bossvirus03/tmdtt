import React from "react";
import { renderStars } from "../helpers/renderStars";
import { useNavigate } from "react-router";
import { LazyLoadImage } from "react-lazy-load-image-component";

function ProductCard({ category, product }) {
  const navigate = useNavigate();
  return (
    <div className="w-[295px] h-[408px] cursor-pointer rounded-2xl shadow-lg bg-white p-4 transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-2xl group">
      <div className="overflow-hidden rounded-2xl mb-4">
        <LazyLoadImage
          className="w-full h-[230px] object-cover rounded-2xl transition-transform duration-300 ease-in-out group-hover:scale-110"
          src={product.mainImage}
          onClick={() => navigate(`/shop/${product.id}`)}
        />
      </div>
      <p
        onClick={() => navigate(`/shop/${product.id}`)}
        className="font-bold mt-2 mb-1 text-[20px] cursor-pointer truncate hover:text-blue-600 transition-colors"
        title={product.name}
      >
        {product.name}
      </p>
      {/* <div className="flex items-center font-light mb-2">
        {renderStars(product.rating, 19, 17)}
        <span className="ml-2 text-gray-500 text-sm">
          {product.rating}/<span className="opacity-50">5</span>
        </span>
      </div> */}
      <div className="flex items-end mt-2">
        <span className="font-bold leading-8 text-[22px] text-blue-600">
          ${product.price}
        </span>
      </div>
      {/* Hiển thị size dưới phần giá */}
      {Array.isArray(product.productVariants) && product.productVariants.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {product.productVariants.map((variant, idx) => (
            <span
              key={idx}
              className="px-3 py-1 border rounded-lg text-sm bg-gray-100 text-gray-700"
            >
              {variant.size}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductCard;
