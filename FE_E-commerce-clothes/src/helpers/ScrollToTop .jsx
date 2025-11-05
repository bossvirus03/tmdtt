import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom"; // Lấy thông tin route hiện tại
import { ArrowUp } from "../assets/svg";

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false); // Trạng thái hiển thị nút
  const location = useLocation(); // Lấy route hiện tại

  // Hàm xử lý khi cuộn trang
  const handleScroll = () => {
    if (window.scrollY > 300) {
      setIsVisible(true); // Hiển thị nút nếu cuộn xuống hơn 300px
    } else {
      setIsVisible(false); // Ẩn nút nếu cuộn lên trên
    }
  };

  // Hàm cuộn lên đầu trang
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // Cuộn mượt lên đầu trang
  };

  useEffect(() => {
    // Gắn sự kiện cuộn
    window.addEventListener("scroll", handleScroll);

    // Cuộn lên đầu trang khi thay đổi route
    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      // Xóa sự kiện cuộn khi component bị hủy
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location]); // Chạy lại khi route thay đổi

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-4 right-4 bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition z-30"
      >
        <ArrowUp />
      </button>
    )
  );
}

export default ScrollToTop;