import React, { useContext } from "react";
import {
  Analytics,
  Category,
  Customers,
  LogOut,
  Oder,
  Setting,
  Product,
} from "../assets/svg";
import { Outlet, useNavigate } from "react-router";
import { Link } from "react-router-dom";
import { AppContext } from "../Context/ContextData";
import useLogout from "../hooks/useLogOut";
import adminImage from "../assets/img/admin.png"; // Adjust the path as necessary


function Dashboard() {
    const { setIsAuth } = useContext(AppContext);
    const navigate = useNavigate();
    
    const {mutate: onLogout, data, error, isLoading, isError} = useLogout()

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
      )
  
      localStorage.clear(); // Clear all local storage data
      setIsAuth(false);
      navigate("/login");
    };
  return (
    <div className="w-screen h-screen flex">
      {/* Sidebar */}
      <div className="w-[300px] h-full bg-[#f1f1f1] px-[38px] py-[32px] rounded-2xl">
        <h1
          onClick={() => navigate("/")} // Navigate to home on click
          className="font-bold text-[28px] leading-10 cursor-pointer font-[Integral] flex items-center justify-center mb-4"
        >
          SHOP.CO
        </h1>

        <Link
          to="/dashboard/"
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <Customers className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Customers</p>
        </Link>

        <Link
          to="/dashboard/product"
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <Product className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Product</p>
        </Link>

        <Link
          to="/dashboard/order"
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <Oder className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Order</p>
        </Link>

        <Link
          to="/dashboard/analytics"
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <Analytics className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Analytics</p>
        </Link>

        <Link
          to="/dashboard/category"
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <Category className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Category</p>
        </Link>

        <Link
          to="/dashboard/setting"
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <Setting className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Settings</p>
        </Link>

        <button
          onClick={() => handleLogOut()}
          className="hover:bg-[#e7e6e6] w-full h-[50px] rounded-2xl flex items-center mb-4"
        >
          <LogOut className="ml-5" />
          <p className="opacity-40 text-xl ml-4"> Sign out</p>
        </button>
      </div>

      <div className="flex-1 bg-[#f1f1f1] px-[38px] py-[10px] rounded-2xl ml-4 h-full flex flex-col">
        {/* Header */}
        <div className="">
          <div className="h-[80px] w-full border-b-2 flex items-center justify-between px-6">
            <h1 className="font-semibold text-3xl">Dashboard</h1>
            <div className="flex items-center gap-3">
              <img
                src={adminImage}
                alt="Admin"
                className="w-10 h-10 rounded-full object-cover"
              />
              <p className="font-semibold text-xl">Admin</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className=" overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
