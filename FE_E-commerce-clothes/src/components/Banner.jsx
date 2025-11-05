import React from "react";
import Button from "./Button";
import VersaceIcon from "../assets/Icon/VersaceIcon";
import ZaraIcon from "../assets/Icon/ZaraIcon";
import GucciIcon from "../assets/Icon/GucciIcon";
import PradaIcon from "../assets/Icon/PradaIcon";
import CalvinKleinIcon from "../assets/Icon/CalvinKleinIcon";
import { FormattedMessage } from "react-intl";

// 🆕 Import Framer Motion và react-intersection-observer
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import bannerImg from "../assets/img/bannerImg.png";
import { Link } from "react-router";

function Banner() {
  // 🆕 Dùng useInView để kiểm tra khi phần tử scroll tới màn hình
  const [leftRef, leftInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [rightRef, rightInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [brandsRef, brandsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div>
      {/* Banner chính */}
      <div className="h-[663px] bg-[#F2F0F1] overflow-hidden">
        <div className="container">
          <div className="flex">
            {/* LEFT SIDE: Tiêu đề, mô tả, button, số liệu */}
            <motion.div
              ref={leftRef} // Gắn ref để quan sát scroll
              className="w-[53%]"
              initial={{ opacity: 0, y: -60 }} // Animation bắt đầu: mờ và dịch lên
              animate={leftInView ? { opacity: 1, y: 0 } : {}} // Nếu in view thì animate tới đây
              transition={{ duration: 1.2, delay: 0.3 }} // Thời gian và độ trễ
            >
              <h1 className="font-extrabold text-[64px] leading-[64px] pt-[103px] font-[Integral]">
                <FormattedMessage id="banner.title" defaultMessage="FIND CLOTHES THAT MATCHES YOUR STYLE" />
              </h1>
              <p className="mt-8 opacity-60 font-light">
                <FormattedMessage id="banner.desc" defaultMessage="Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style." />
              </p>

              <Link to={"/shop"}>
              <  Button className="mt-8">
                  <FormattedMessage id="banner.shop_now" defaultMessage="Shop now" />
                </Button>
              </Link>
              {/* Thống kê số liệu */}
              <div className="flex gap-10 w-[596px] justify-between mt-12 mx-2">
                <div>
                  <h1 className="text-[40px] font-bold">200+</h1>
                  <p className="opacity-60 font-light text-sm whitespace-nowrap">
                    <FormattedMessage id="banner.stat.brands" defaultMessage="International Brands" />
                  </p>
                </div>
                <div className="border-r-[2px]" />
                <div>
                  <h1 className="text-[40px] font-bold">2,000+ </h1>
                  <p className="opacity-60 font-light text-sm whitespace-nowrap">
                    <FormattedMessage id="banner.stat.products" defaultMessage="High-Quality Products" />
                  </p>
                </div>
                <div className="border-r-[2px]" />
                <div>
                  <h1 className="text-[40px] font-bold">30,000+</h1>
                  <p className="opacity-60 font-light text-sm whitespace-nowrap">
                    <FormattedMessage id="banner.stat.customers" defaultMessage="Happy Customers" />
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE: Hình ảnh bên phải */}
            <motion.div
              ref={rightRef}
              className="w-[50%] bg-no-repeat mb-[-120px] bg-center"
              style={{
                backgroundImage: `url(${bannerImg})`,
                backgroundSize: "120%",
              }}
              initial={{ opacity: 0, y: 60 }} // Animation bắt đầu: mờ và dịch xuống
              animate={rightInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.4 }}
            />
          </div>
        </div>
      </div>

      {/* BRAND SECTION: Các logo thương hiệu */}
      <motion.div
        ref={brandsRef}
        className="h-[122px] bg-black w-full"
        initial={{ opacity: 0, y: 30 }} // Fade in nhẹ từ dưới
        animate={brandsInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="container h-full">
          <div className="flex justify-between h-full items-center">
            <VersaceIcon />
            <ZaraIcon />
            <GucciIcon />
            <PradaIcon />
            <CalvinKleinIcon />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Banner;
