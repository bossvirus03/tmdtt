import React, { useContext, useState, useRef, useEffect } from "react";
import SearchIcon from "../assets/Icon/SearchIcon";
import CartIcon from "../assets/Icon/CartIcon";
import UserIcon from "../assets/Icon/UserIcon";
import { Link, useNavigate } from "react-router";
import LogOutIcon from "../assets/Icon/LogOutIcon";
import { AppContext } from "../Context/ContextData";
import useLogout from "../hooks/useLogOut";
import { a } from "framer-motion/client";
import VietNamFlag from "../assets/img/VietNam.png";
import AmericaFlag from "../assets/img/America.png";
import { FormattedMessage } from "react-intl";
import { useGetCartByUserId } from "../hooks/useGetCartByUserId";
import useDeleteCartItem from "../hooks/useDeleteCartItem";

function Header() {
  const [search, setSearch] = useState("");
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isShowSearchSuggestions, setIsShowSearchSuggestions] = useState(false);
  const [displayUsser, setDisplayUsser] = useState(false);
  const [isCartDropdownVisible, setIsCartDropdownVisible] = useState(false);
  const langDropdownRef = useRef(null);
  const userDropdownRef = useRef(null);
  const cartDropdownRef = useRef(null);

  const { setIsAuth, locale, setLocale, isAuth } = useContext(AppContext);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const toggle = () => {
    setDisplayUsser(!displayUsser);
  };

  // Xử lý đăng xuất
  const { mutate: onLogout, data, error, isLoading, isError } = useLogout();

  // Hook xóa cart item
  const { mutate: deleteCartItem, isLoading: isDeletingCartItem } =
    useDeleteCartItem();

  // Lấy userId từ localStorage
  const userId = localStorage.getItem("userId");
  const {
    data: cartData,
    isPending,
    isError: isErrorGetCart,
    error: errorGetCarByUserId,
    refetch,
  } = useGetCartByUserId(userId);



  const cartId = cartData?.data?.data?.id || null; // Lấy cartId từ dữ liệu giỏ hàng
  console.log("cartId", cartId);
  localStorage.setItem("cartId", cartId); // Lưu cartId vào localStorage

  const handleLogOut = () => {
    onLogout(
      {},
      {
        onSuccess: (response) => {
          alert(response.data.message);
          console.log("Logout successful:", response);
        },
        onError: (error) => {
          console.error("Logout failed:", error);
        },
      }
    );

    localStorage.clear(); // Clear all local storage data
    setIsAuth(false);
    navigate("/login");
  };

  const handleLogoClick = (e) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const role = localStorage.getItem("role"); // Get the role from local storage

  const handleDashboardClick = () => {
    navigate("/dashboard"); // Navigate to the dashboard
  };

  // Đóng dropdown khi click ra ngoài
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target) &&
        isDropdownVisible
      ) {
        setIsDropdownVisible(false);
      }
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target) &&
        displayUsser
      ) {
        setDisplayUsser(false);
      }
      if (
        cartDropdownRef.current &&
        !cartDropdownRef.current.contains(event.target) &&
        isCartDropdownVisible
      ) {
        setIsCartDropdownVisible(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownVisible, displayUsser, isCartDropdownVisible]);

  const { setRefetchCart } = useContext(AppContext);

  // useEffect(() => {
  //   // if (refetch) {
  //     setRefetchCart(() => refetch); // Cập nhật hàm refetch vào context
  //   // }
  // }, [cartData]);

  return (
    <div className="fixed z-50 top-0 left-0 w-full bg-white shadow-md h-[96px] ">
      <div className="container py-6">
        <div className="flex h-[48px] items-center justify-between">
          <Link
            to={"/"}
            onClick={handleLogoClick}
            className="font-bold text-[24px] md:text-[32px] leading-10 cursor-pointer font-[Integral]"
          >
            SHOP.CO
          </Link>
          <div className="flex items-center text-[14px] md:text-[16px] leading-6 font-normal gap-4 md:gap-10">
            <ul className="hidden md:flex items-center gap-4 md:gap-6 pr-6">
              <Link to="shop" className="cursor-pointer relative group">
                <FormattedMessage id="header.all" defaultMessage="Tất cả" />
                <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </Link>
              <Link to="shop" className="cursor-pointer relative group">
                <FormattedMessage id="header.male" defaultMessage="Nam" />
                <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </Link>
              <Link to="shop" className="cursor-pointer relative group">
                <FormattedMessage id="header.female" defaultMessage="female" />
                <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </Link>
              <Link to="shop" className="cursor-pointer relative group">
                <FormattedMessage
                  id="header.children"
                  defaultMessage="Trẻ em"
                />
                <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </Link>
            </ul>

            <div className="flex items-center relative bg-[#F0F0F0] rounded-3xl pl-3 md:pl-5 h-[36px] md:h-[48px] w-[200px] md:w-[400px] lg:w-[520px]">
              <SearchIcon />
              <input
                onFocus={() => setIsShowSearchSuggestions(true)}
                onBlur={() => setIsShowSearchSuggestions(false)}
                onChange={(e) => setSearch(e.target.value)}
                // placeholder={
                //  <FormattedMessage
                //     id="header.search"
                //     defaultMessage="Tìm kiếm sản phẩm..."
                //   />
                // }
                type="text"
                className="placeholder:font-light bg-transparent pl-2 focus:outline-none w-full"
              />
              {isShowSearchSuggestions && (
                <div className="text-black absolute bg-white shadow-2xl top-12 rounded-lg min-h-52 w-[95%] p-4">
                  <h1>Search for {search}:</h1>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 md:gap-[14px]">
              <div className="relative" ref={cartDropdownRef}>
                <div
                  onClick={() =>
                    setIsCartDropdownVisible(!isCartDropdownVisible)
                  }
                  className="cursor-pointer relative"
                >
                  <CartIcon />
                  {cartData?.data?.data?.cartItems?.length > 0 && (
                    <span
                      className="absolute -top-1.5 -right-2.5 bg-white text-red-600 font-bold rounded-full px-1.5 py-0.5 text-[10px] border border-orange-500 shadow"
                      style={{
                        minWidth: "12px",
                        height: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {cartData.data.data.cartItems.length}
                    </span>
                  )}
                </div>
                <div
                  className={`absolute right-[-8px] top-[38px] bg-[#f5f1f1] rounded-lg transition-all duration-500 ease-in-out shadow-lg transform ${
                    isCartDropdownVisible
                      ? "h-[400px] opacity-100 scale-y-100"
                      : "h-0 opacity-0 scale-y-0"
                  } w-[400px] origin-top flex flex-col`}
                >
                  <div className="flex-1 overflow-y-auto p-6">
                    <h2 className="font-bold mb-4">Giỏ hàng của bạn</h2>
                    <div className="space-y-4">
                      {!cartData?.data?.data?.cartItems?.length ? (
                        <p className="text-gray-500 text-center">
                          Chưa có sản phẩm nào trong giỏ hàng.
                        </p>
                      ) : (
                        cartData.data.data.cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-4 pb-4 border-b items-center"
                          >
                            <img
                              src={item.product.mainImage}
                              alt={item.product.name}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h3 className="font-medium">
                                {item.product.name}
                              </h3>
                              <div className="text-sm text-gray-600 mt-1">
                                <p>Số lượng: {item.quantity}</p>
                                <p className="font-medium text-black">
                                  {new Intl.NumberFormat("vi-VN", {
                                    style: "currency",
                                    currency: "VND",
                                  }).format(item.price)}
                                </p>
                              </div>
                            </div>
                            <button
                              className="ml-2 p-1 rounded-full hover:bg-red-100 transition"
                              title="Xóa sản phẩm"
                              disabled={isDeletingCartItem}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (
                                  window.confirm(
                                    "Bạn có chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?"
                                  )
                                ) {
                                  deleteCartItem(item.id, {
                                    onSuccess: () => {
                                      refetch();
                                    },
                                  });
                                }
                              }}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5 text-red-500"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M6 18L18 6M6 6l12 12"
                                />
                              </svg>
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                    {cartData?.data?.data?.cartItems?.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between font-medium">
                          <span>Tổng tiền:</span>
                          <span>
                            {new Intl.NumberFormat("vi-VN", {
                              style: "currency",
                              currency: "VND",
                            }).format(
                              cartData.data.data.cartItems.reduce(
                                (total, item) => total + item.price * item.quantity,
                                0
                              )
                            )}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <Link
                    to="/cart"
                    className="block text-center py-3 border-t border-gray-200 rounded-lg text-black hover:text-gray-700 font-medium bg-gray-100"
                    onClick={() => setIsCartDropdownVisible(false)}
                  >
                    Xem chi tiết giỏ hàng
                  </Link>
                </div>
              </div>
              <div
                className="hover:opacity-90 rounded-lg p-3"
                ref={langDropdownRef}
              >
                <img
                  src={locale === "vi" ? VietNamFlag : AmericaFlag}
                  alt={locale === "vi" ? "Vietnam Flag" : "America Flag"}
                  className="rounded-full w-6 h-6 object-cover cursor-pointer"
                  onClick={toggleDropdown}
                />
                <div
                  className={`absolute top-[70px] right-[370px] bg-[#f5f1f1] rounded-lg p-3 transition-all duration-500 ease-in-out overflow-hidden shadow-lg transform ${
                    isDropdownVisible
                      ? "max-h-[130px] opacity-100 scale-y-100"
                      : "max-h-0 opacity-0 scale-y-0"
                  } w-[130px] origin-top`}
                >
                  <ul className="">
                    <li
                      className="flex justify-between py-1 hover:bg-gray-200 cursor-pointer"
                      onClick={() => {
                        setLocale("vi");
                        setIsDropdownVisible(false);
                      }}
                    >
                      <span>Tiếng Việt</span>
                      <img
                        src={VietNamFlag}
                        alt="Vietnam Flag"
                        className="rounded-full w-6 h-6 object-cover"
                      />
                    </li>
                    <li
                      className="flex justify-between py-1 hover:bg-gray-200 cursor-pointer"
                      onClick={() => {
                        setLocale("en");
                        setIsDropdownVisible(false);
                      }}
                    >
                      <span>English</span>
                      <img
                        src={AmericaFlag}
                        alt="America Flag"
                        className="rounded-full w-6 h-6 object-cover"
                      />
                    </li>
                  </ul>
                </div>
              </div>
              <div className="relative" ref={userDropdownRef}>
                <div onClick={() => toggle()}>
                  <UserIcon />
                </div>
                <div
                  className={`absolute right-[-8px] top-[38px] bg-[#f5f1f1] rounded-lg p-3 transition-all duration-500 ease-in-out overflow-hidden shadow-lg transform ${
                    displayUsser
                      ? "max-h-[130px] opacity-100 scale-y-100"
                      : "max-h-0 opacity-0 scale-y-0"
                  } w-[150px] origin-top`}
                >
                  <ul className="flex flex-col gap-1">
                    {isAuth ? (
                      <>
                        {role === "ADMIN" && (
                          <li
                            onClick={handleDashboardClick}
                            className="cursor-pointer hover:bg-slate-200 p-1 hover:rounded-lg"
                          >
                            <FormattedMessage
                              id="header.dashboard"
                              defaultMessage="Quản trị"
                            />
                          </li>
                        )}
                        <li className="cursor-pointer hover:bg-slate-200 p-1 hover:rounded-lg">
                          <FormattedMessage
                            id="header.profile"
                            defaultMessage="Hồ sơ"
                          />
                        </li>
                        <li
                          onClick={() => handleLogOut()}
                          className="flex gap-2 cursor-pointer hover:bg-slate-200 p-1 hover:rounded-lg"
                        >
                          <span>
                            <FormattedMessage
                              id="header.logout"
                              defaultMessage="Đăng xuất"
                            />
                          </span>
                          <LogOutIcon />
                        </li>
                      </>
                    ) : (
                      <li
                        className="cursor-pointer hover:bg-slate-200 p-1 hover:rounded-lg"
                        onClick={() => navigate("/login")}
                      >
                        <FormattedMessage
                          id="header.login"
                          defaultMessage="Đăng nhập"
                        />
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
