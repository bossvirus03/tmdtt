import React, { useContext, useEffect, useState } from "react";
import EyeIcon from "../assets/Icon/EyeIcon";
import EyeSlashIcon from "../assets/Icon/EyeSlashIcon";
import { Link, useNavigate } from "react-router";
import SignInButton from "../components/SignInButton";
import ScrollReveal from "scrollreveal";
import useLogin from "../hooks/useLogin";
import { getToken, setToken } from "../services/localStorageService";
import { AppContext } from "../Context/ContextData";
import { useMyProfile } from "../hooks/useGetMyProfile";

function LogIn() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const { setIsAuth} = useContext(AppContext);

  const { mutate: onLogin, data, error, isLoading, isError } = useLogin();

  const navigate = useNavigate();

  // Kiểm tra đăng nhập
  const validateForm = () => {
    let isValid = true;
    setEmailError("");
    setPasswordError("");
  
    if (!email.trim()) { 
      setEmailError("Email is required");
      isValid = false;
    }
    if (!password.trim()) { 
      setPasswordError("Password is required");
      isValid = false;
    }
    return isValid;
  };

  // Xử lý sự kiện khi nhấn nút đăng nhập
  const handleLogIn = (e) => {
    e.preventDefault();
  
    if (!validateForm()) return;
  
    onLogin(
      { email, password },
      {
        onSuccess: (response) => {

          console.log("Login successful:", response);
  
          const { token, refreshToken, role } = response.data.data;
          setToken(token);
          localStorage.setItem("refreshToken", refreshToken);
          localStorage.setItem("role", role);
          localStorage.setItem("isAuth", "true");
          setIsAuth(true);
          navigate("/");
        },
        onError: (error) => {
          console.error("Login failed:", error);
  
          if (error.response && error.response.status === 401) {
            setEmailError("Invalid email or password");
          } else {
            setPasswordError("An error occurred. Please try again.");
          }
        },
      }
    );
  };

  //chặn khoảng trắng khi nhấn phím cách
  const preventSpace = (e) => {
    if (e.key === " ") {
      e.preventDefault();
    }
  };


  const socialProviders = [
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/2b938d459ab07f076de5460d2a50b950a2c66ae6f777acddb7252066065529b2?placeholderIfAbsent=true&apiKey=4da04f992eee41898e0913735c116203",
      text: "Sign up with Facebook",
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/82fa7bb389eb5aee6c646970cd1ff03f82f103d4c7e805bcaac0e2a53959c40a?placeholderIfAbsent=true&apiKey=4da04f992eee41898e0913735c116203",
      text: "Sign up with Google",
    },
  ];

  useEffect(() => {
    const accessToken = getToken();
    if (accessToken) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="flex items-center justify-center h-[100vh] bg-[#f6f0f0]">
      {/* Hiển thị Alert nếu alert.show là true */}
      {/* Card Container */}
      <div className=" log-in p-6 rounded-xl shadow-lg w-[550px] relative bg-white h-[600px]">
        {/* Form */}
        <div className="w-full ">
          <span className=" flex justify-center text-[48px] font-bold">
            SHOP.CO
          </span>
          <form className="mt-4 w-full" onSubmit={handleLogIn}>
            {/* Email Input */}
            <div className="mb-4">
              <label className="block font-semibold text-xl text-gray-700">
                Email
              </label>
              <div className="relative mt-2">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={preventSpace}
                  type="text"
                  className="w-full px-5 py-3 border rounded-md shadow-sm"
                  placeholder="Enter your Email"
                />
                <p className="text-red-500">{emailError}</p>
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <label
                htmlFor="password"
                label
                className="block font-semibold text-xl text-gray-700"
              >
                Password
              </label>
              <div className="relative w-full mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={preventSpace}
                  className="w-full px-5 py-3 pr-10 border rounded-md shadow-sm bg-transparent "
                  placeholder="Enter your password"
                />
                <p className="text-red-500">{passwordError}</p>

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-3 w-5 h-5 -translate-y-1/2 text-gray-500 focus:outline-none"
                >
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between mb-4">
              <label className="flex items-center text-xl">
                <input
                  type="checkbox"
                  className="h-4 w-4 border-gray-300 rounded"
                />
                <span className="ml-2 text-gray-700">Remember me</span>
              </label>
              <Link to={"/forgot-password"} className="text-sm hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* Login and Register Buttons */}
            <div className="flex justify-between gap-4">
              <button
                type="submit"
                className="w-1/2 py-3 px-4 bg-black text-white rounded-2xl text-xl hover:bg-[#d6d1d1] hover:text-black"
              >
                Login
              </button>

              {/* Register Link */}
              <a
                href="/register"
                className="w-1/2 py-3 px-4 bg-black text-white rounded-2xl text-xl text-center hover:bg-[#d6d1d1] hover:text-black"
              >
                Register
              </a>
            </div>
          </form>
          <div className="flex flex-col text-lg max-w-[454px] text-zinc-800 w-full items-center justify-center mt-4 mx-auto ">
            {socialProviders.map((provider, index) => (
              <div
                key={index}
                className={index > 0 ? "mt-4 w-full " : "w-full"}
              >
                <SignInButton
                  icon={provider.icon}
                  text={provider.text}
                  onClick={() => {}}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LogIn;
