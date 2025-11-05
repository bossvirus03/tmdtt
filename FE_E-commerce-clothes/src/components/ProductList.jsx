import React from "react";
import { useGetAllProducts } from "../hooks/useGetAllProducts";
import ProductGrid from "./ProductGrid";
import Button from "./Button";
import casualImage from "../assets/img/casual.png";
import formalImage from "../assets/img/formal.png";
import partyImage from "../assets/img/party.png";
import gymImage from "../assets/img/gym.png";
import { renderStars } from "../helpers/renderStars";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import TickIcon from "../assets/Icon/tickIcon";
import { reviews } from "../services/ApiService";
import { Link, useNavigate } from "react-router";
import { motion } from "framer-motion"; // Thêm framer-motion để tạo hiệu ứng
import { useInView } from "react-intersection-observer"; // Thêm react-intersection-observer để phát hiện khi phần tử xuất hiện trong viewport
import { FormattedMessage } from "react-intl";

const responsive = {
  superLargeDesktop: {
    breakpoint: { max: 4000, min: 3000 },
    items: 10,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

function ProductList() {
  const { data, isPending } = useGetAllProducts();
  const productListData = data?.data.data || [];

  // Sử dụng useInView để phát hiện khi phần tử xuất hiện trong viewport
  const [newArrivalRef, newArrivalInView] = useInView({ triggerOnce: true }); // Thêm ref và trạng thái inView cho phần "NEW ARRIVALS"
  const [topSellRef, topSellInView] = useInView({ triggerOnce: true }); // Thêm ref và trạng thái inView cho phần "TOP SELLING"
  const [byStyleRef, byStyleInView] = useInView({ triggerOnce: true }); // Thêm ref và trạng thái inView cho phần "BROWSE BY DRESS STYLE"
  const [feedbackRef, feedbackInView] = useInView({ triggerOnce: true }); // Thêm ref và trạng thái inView cho phần "OUR HAPPY CUSTOMERS"

  const navigate = useNavigate();

  // Kiểm tra xem token đã hết hạn hay chưa
  // Nếu hết hạn thì xóa token và điều hướng về trang đăng nhập
  const clearAuthIfExpired = () => {
    const expiryTime = localStorage.getItem("token_expiry");
    if (expiryTime && Date.now() > Number(expiryTime)) {
      localStorage.clear();
      navigate("/login"); // redirect về trang đăng nhập
    }
  };

  clearAuthIfExpired(); // Kiểm tra và xóa auth nếu hết hạn

  return (
    <div>
      <div className="container">
        {/* Hiển thị sản phẩm mới */}
        <motion.h1
          ref={newArrivalRef} // Gắn ref để theo dõi khi phần tử này xuất hiện
          className="new-arrival-title mt-[72px] font-extrabold text-[48px] mb-[55px] flex justify-center leading-[58px] font-[Integral]"
          initial="hidden" // Trạng thái ban đầu của hiệu ứng
          animate={newArrivalInView ? "visible" : "hidden"} // Kích hoạt hiệu ứng khi phần tử xuất hiện
          variants={fadeInUp} // Sử dụng hiệu ứng fadeInUp
        >
          <FormattedMessage id="products.popular" defaultMessage={"SẢN PHẨM THỊNH HÀNH"}/>

        </motion.h1>
        <motion.div
          ref={newArrivalRef} // Gắn ref để theo dõi khi phần tử này xuất hiện
          className="new-arrival-products"
          initial="hidden"
          animate={newArrivalInView ? "visible" : "hidden"}
          variants={fadeInUp}
        >
          <ProductGrid
            numberItems={4}
            category="new"
            isPending={isPending}
            listProducts={productListData}
            className={"md:grid-cols-4 "}
            sliceNumberStart={0}
            sliceNumberEnd={4}
          />
          <div className="w-full flex justify-center mt-9">
            <Link to={"/shop"}>
              <Button isPrimary={false}>
                <FormattedMessage id="products.view-all" defaultMessage={"XEM TẤT CẢ"}/>
                </Button>
            </Link>
          </div>
        </motion.div>

        <div className="border-b-2 mt-16"></div>

        {/* Hiển thị sản phẩm bán chạy */}
        <motion.h1
          ref={topSellRef} // Gắn ref để theo dõi khi phần tử này xuất hiện
          className="new-sell-title mt-[72px] font-extrabold text-[48px] mb-[55px] flex justify-center leading-[58px] font-[Integral]"
          initial="hidden"
          animate={topSellInView ? "visible" : "hidden"}
          variants={fadeInUp}
        >
          <FormattedMessage id="products.modern" defaultMessage={"THỜI TRANG HIỆN ĐẠI"}/>
        </motion.h1>

        <motion.div
          ref={topSellRef} // Gắn ref để theo dõi khi phần tử này xuất hiện
          className="new-sell-products"
          initial="hidden"
          animate={topSellInView ? "visible" : "hidden"}
          variants={fadeInUp}
        >
          <ProductGrid
          numberItems={4}
            category={"sell"}
            isPending={isPending}
            listProducts={productListData}
            className={"md:grid-cols-4 "}
            sliceNumberStart={4}
            sliceNumberEnd={8}
          />

          <div className="w-full flex justify-center mt-9">
            <Link to={"/shop"}>
              <Button isPrimary={false}>
                <FormattedMessage id="products.view-all" defaultMessage={"XEM TẤT CẢ"}/>
                </Button>
            </Link>
          </div>
        </motion.div>

        {/* Hiển thị sản phẩm theo phong cách
        <motion.div
          ref={byStyleRef} // Gắn ref để theo dõi khi phần tử này xuất hiện
          className="by-style h-[866px] mt-[80px] w-full bg-[#F0F0F0] px-16 py-[76px] flex flex-col items-center rounded-2xl"
          initial="hidden"
          animate={byStyleInView ? "visible" : "hidden"}
          variants={fadeInLeft}
        >
          <h1 className="font-extrabold text-[48px] leading-[58px] mb-16 font-[Integral]">
            BROWSE BY DRESS STYLE
          </h1>
          <div className="grid grid-rows-[repeat(2,_289px)] grid-cols-12 gap-5 w-full text-[36px]">
            <div
              className="cursor-pointer row-span-1 col-span-4 pt-[22px] pl-[32px] rounded-3xl "
              style={{ backgroundImage: `url(${casualImage})` }}
            >
              Casual
            </div>

            <div
              style={{ backgroundImage: `url(${formalImage})` }}
              className="cursor-pointer row-span-1 col-span-8 pt-[22px] pl-[32px] rounded-3xl"
            >
              Formal
            </div>

            <div
              style={{ backgroundImage: `url(${partyImage})` }}
              className="cursor-pointer col-span-8  pt-[22px] pl-[32px] rounded-3xl"
            >
              Party
            </div>

            <div
              style={{ backgroundImage: `url(${gymImage})` }}
              className="cursor-pointer col-span-4 pt-[22px] pl-[32px] rounded-3xl"
            >
              Gym
            </div>
          </div>
        </motion.div> */}

        {/* Hiển thị phản hồi của khách hàng */}
        <motion.div
          ref={feedbackRef} // Gắn ref để theo dõi khi phần tử này xuất hiện
          className="w-full feedback"
          initial="hidden"
          animate={feedbackInView ? "visible" : "hidden"}
          variants={fadeInRight}
        >
          <h1 className="mt-[80px] font-extrabold text-[48px] leading-[58px] font-[Integral]">
            <FormattedMessage id="products.feedback" defaultMessage={"PHẢN HỒI CỦA KHÁCH HÀNG"}/>
          </h1>
          <Carousel
            className="flex mt-10 justify-between w-full relative z-20"
            responsive={responsive}
          >
            {reviews.map((review, index) => (
              <div
                key={index}
                className="border-2 border-[#e7e6e6] rounded-2xl p-4 w-[400px] h-[240px] pt-7 px-8"
              >
                <div className="flex">{renderStars(review.rating, 36)}</div>
                <div className="flex gap-2 mt-[10px] mb-[7px]">
                  <span className="font-bold text-[20px] leading-6">
                    {review.name}
                  </span>
                  <TickIcon />
                </div>
                <p className="opacity-40 font-[Satoshi]">{review.text}</p>
              </div>
            ))}
          </Carousel>
        </motion.div>
      </div>
    </div>
  );
}

export default ProductList;
