import React, { useState } from "react";
import { useNavigate } from "react-router";
import useRegister from "../hooks/useRegister";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const { mutate: onRegister, data, error, isLoading, isError } = useRegister();

  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = "Username is required";
    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const requestData = {
      name: username,
      email,
      password,
    };

    onRegister(requestData, {
      onSuccess: (response) => {
        console.log("Registration successful:", response);
        alert(response.message || "User registered successfully");
        navigate("/login");
      },
      onError: (error) => {
        console.error("Registration failed:", error);
        if (error.response && error.response.data) {
          setErrors({ apiError: error.response.data.message || "An error occurred during registration." });
        }
      },
    });
  };

  return (
    <div className="flex items-center justify-center h-[100vh] bg-[#f6f0f0]">
      <div className="register p-6 rounded-xl shadow-lg w-[550px] relative bg-white ">
        <div className="w-full">
          <span className="flex justify-center text-[48px] font-bold">
            SHOP.CO
          </span>
          <form className="mt-4 w-full" onSubmit={handleRegister}>
            {/* Username Input */}
            <div className="mb-4">
              <label className="block font-semibold text-xl text-gray-700">
                Username
              </label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                className="w-full px-5 py-3 border rounded-md shadow-sm"
                placeholder="Enter your username"
              />
              <p className="text-red-500">{errors.username}</p>
            </div>

            {/* Email Input */}
            <div className="mb-4">
              <label className="block font-semibold text-xl text-gray-700">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                className="w-full px-5 py-3 border rounded-md shadow-sm"
                placeholder="Enter your email"
              />
              <p className="text-red-500">{errors.email}</p>
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label className="block font-semibold text-xl text-gray-700">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="w-full px-5 py-3 border rounded-md shadow-sm"
                placeholder="Enter your password"
              />
              <p className="text-red-500">{errors.password}</p>
            </div>

            {/* Confirm Password Input */}
            <div className="mb-6">
              <label className="block font-semibold text-xl text-gray-700">
                Confirm Password
              </label>
              <input
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                type="password"
                className="w-full px-5 py-3 border rounded-md shadow-sm"
                placeholder="Confirm your password"
              />
              <p className="text-red-500">{errors.confirmPassword}</p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full py-3 px-4 bg-black text-white rounded-2xl text-xl hover:bg-[#d6d1d1] hover:text-black"
              disabled={isLoading}
            >
              {isLoading ? "Registering..." : "Register"}
            </button>
            <p className="text-red-500 mt-2">{errors.apiError}</p>

            {/* Back to Login */}
            <div className="mt-4 text-center">
              <span className="text-gray-700">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-blue-500 hover:underline"
                >
                  Login
                </a>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
