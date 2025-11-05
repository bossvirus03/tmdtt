import React from "react";
import Button from "./Button";
import LetterIcon from "../assets/Icon/LetterIcon";
import TwitterIcon from "../assets/Icon/TwitterIcon";
import Facebook from "../assets/Icon/FacebookIcon";
import FacebookIcon from "../assets/Icon/FacebookIcon";
import InstagramIcon from "../assets/Icon/InstagramIcon";
import GithubIcon from "../assets/Icon/GithubIcon";
import VisaIcon from "../assets/Icon/VisaIcon";
import BankCradIcon from "../assets/Icon/BankCradIcon";
import PaybalIcon from "../assets/Icon/PaybalIcon";
import ApplePayIcon from "../assets/Icon/ApplePayIcon";
import GooglePay from "../assets/Icon/GooglePay";
import { FormattedMessage, useIntl } from "react-intl";

function Footer() {
  const intl = useIntl();
  return (
    <div className="h-[590px] w-full mt-[80px] relative ">
      <div className="container w-full z-20 relative">
        <div className="h-[180px] bg-black rounded-3xl px-[64px] py-[37px] w-full flex justify-between">
          <div className="text-[40px] text-white w-[550px] leading-[45px] font-extrabold py-2 font-[Integral]">
            <FormattedMessage id="footer.stay_update" defaultMessage="CẬP NHẬT NHỮNG ƯU ĐÃI MỚI NHẤT" />
          </div>
          <div className="flex flex-col w-[350px] justify-between">
            <div className="h-12 bg-white rounded-3xl flex items-center gap-4 px-4">
              <LetterIcon />
              <input
                type="text"
                placeholder={intl.formatMessage({ id: "footer.email_placeholder", defaultMessage: "Nhập địa chỉ email của bạn" })}
                className="h-12 rounded-3xl focus:outline-none placeholder-font-extralight placeholder:font-extralight"
              />
            </div>
            <Button isPrimary={false} className={"bg-white w-[350px]"}>
              <FormattedMessage id="footer.subscribe" defaultMessage="Đăng ký nhận bản tin" />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full  h-[500px] bg-[#F0F0F0] absolute top-[90px] z-10">
       <div className="container">
          <div className=" w-full h-full flex justify-between pt-[140px]">
            <div className="w-[248px]">
              <p className="font-extrabold text-[34px] leading-10 font-[Integral]">SHOP.CO</p>
              <p className="mt-[25px] opacity-60">
                <FormattedMessage id="footer.slogan" defaultMessage="Chúng tôi có những bộ quần áo phù hợp với phong cách của bạn và khiến bạn tự hào khi mặc. Từ nữ đến nam." />
              </p>
              <div className="mt-[35px] flex gap-3">
                <div className="cursor-pointer">
                  <TwitterIcon />
                </div>
                <div className="cursor-pointer">
                  <FacebookIcon />
                </div>
                <div className="cursor-pointer">
                  <InstagramIcon />
                </div>
                <div className="cursor-pointer">
                  <GithubIcon />
                </div>
              </div>
            </div>
            <div className="">
              <span><FormattedMessage id="footer.company" defaultMessage="CÔNG TY" /></span>
              <ul className="mt-[16px] flex flex-col gap-2">
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.about" defaultMessage="Giới thiệu" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.features" defaultMessage="Tính năng" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.works" defaultMessage="Hoạt động" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.career" defaultMessage="Nghề nghiệp" /></li>
              </ul>
            </div>
            <div className="">
              <span><FormattedMessage id="footer.help" defaultMessage="HỖ TRỢ" /></span>
              <ul className="mt-[16px] flex flex-col gap-2">
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.customer_support" defaultMessage="Hỗ trợ khách hàng" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.delivery_details" defaultMessage="Chi tiết giao hàng" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.terms" defaultMessage="Điều khoản & Điều kiện" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.privacy" defaultMessage="Chính sách bảo mật" /></li>
              </ul>
            </div>
            <div className="">
              <span><FormattedMessage id="footer.faq" defaultMessage="FAQ" /></span>
              <ul className="mt-[16px] flex flex-col gap-2">
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.account" defaultMessage="Tài khoản" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.manage_deliveries" defaultMessage="Quản lý giao hàng" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.orders" defaultMessage="Đơn hàng" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.payments" defaultMessage="Thanh toán" /></li>
              </ul>
            </div>
            <div className="">
              <span><FormattedMessage id="footer.resources" defaultMessage="TÀI NGUYÊN" /></span>
              <ul className="mt-[16px] flex flex-col gap-2">
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.free_ebooks" defaultMessage="Sách điện tử miễn phí" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.dev_tutorial" defaultMessage="Hướng dẫn phát triển" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.blog" defaultMessage="Blog hướng dẫn" /></li>
                <li className="cursor-pointer font-light opacity-60"><FormattedMessage id="footer.youtube" defaultMessage="Danh sách Youtube" /></li>
              </ul>
            </div>
          </div>
          <div className="border-b-2 mt-[25px]"></div>
          <div className="flex justify-between">
            <p className="mt-3 opacity-50"><FormattedMessage id="footer.copyright" defaultMessage="Shop.co @ 2024-2025, by Trần Đức Vương" /></p>
            <div className="flex gap-3 ">
              <VisaIcon />
              <BankCradIcon />
              <PaybalIcon />
              <ApplePayIcon  />
              <GooglePay />
            </div>
            </div>
       </div>
      </div>
    </div>
  );
}

export default Footer;
