import { useContext, useEffect } from "react";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import CartPage from "../pages/CartPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import AuthLayout from "../layouts/AuthLayout";
import LogIn from "../pages/LogIn";
import ShopPage from "../pages/ShopPage";
import HomePage from "../pages/HomePage";
import { AppContext } from "../Context/ContextData";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import Dashboard from "../pages/Dashboard";
import Customers from "../components/components-dashboard/Customers";
import Order from "../components/components-dashboard/Order";
import Analytics from "../components/components-dashboard/Analytics";
import Category from "../components/components-dashboard/Category";
import Setting from "../components/components-dashboard/Setting";
import Product from "../components/components-dashboard/Product";
import Register from "../pages/Register";
import ProductCreate from "../components/components-dashboard/ProductCreate";
import ForgotPassword from "../pages/Forgot-password";
import ResetPassword from "../pages/Reset-password";

// Component wrapper cho Router
function RouterWrapper() {
  const { setIsAuth } = useContext(AppContext);

  useEffect(() => {
    const auth = localStorage.getItem("isAuth");
    if (auth === "true") {
      setIsAuth(true);
    }
  }, [setIsAuth]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        // <ProtectedRoute>
          <MainLayout />
        // </ProtectedRoute>
      ),
      children: [
        {
          path: "",
          element: <HomePage />,
        },
        {
          path: "shop",
          element: <Outlet />,
          children: [
            { path: "", element: <ShopPage /> },
            { path: ":id", element: <ProductDetailsPage /> },
          ],
        },
        {
          path: "cart",
          element: <CartPage />,
        },
      ],
    },

    {
      path: "/dashboard",
      element: (
        <Dashboard>
          <Outlet />
        </Dashboard>
      ),
      children: [
        {
          path: "",
          element: (
            // <ProtectedRoute>
              <Outlet />
            // </ProtectedRoute>
          ),
          children: [
            { path: "", element: <Customers /> },
          ],
        },
        {
          path: "product",
          element: <Product />,
        },
        {
          path: "product/create",
          element: <ProductCreate />,
        },
        {
          path: "order",
          element: <Order />,
        },
        {
          path: "analytics",
          element: <Analytics />,
        },
        {
          path: "category",
          element: <Category />,
        },
        {
          path: "setting",
          element: <Setting />,
        },
      ],
    },
    {
      path: "/login",
      element: (
        // <PublicRoute>
          <AuthLayout />
        // </PublicRoute>
      ),
      children: [
        {
          path: "",
          element: <LogIn />,
        },
      ],
    },
    {
      path: "/register",
      element: <AuthLayout />,
      children: [
        {
          path: "",
          element: <Register />,
        },
      ],
    },
    {
      path: "/forgot-password",
      element: <AuthLayout />,
      children: [
        {
          path: "",
          element: <ForgotPassword />,
        },
      ],
    },
    {
      path: "/reset-password",
      element: <ResetPassword />,
    },
    {
      path: "*",
      element: <p>404 not found</p>,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default RouterWrapper;
