import { createBrowserRouter } from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import AdminLayout from "../layouts/AdminLayout";
import Home from "../pages/shop/Home";
import Products from "../pages/shop/Products";
import ProductDetails from "../pages/shop/ProductDetails";
import Cart from "../pages/shop/Cart";
import Checkout from "../pages/shop/Checkout";
import OrderSuccess from "../pages/shop/OrderSuccess";
import Dashboard from "../pages/admin/Dashboard";
import AdminProducts from "../pages/admin/Products";
import Categories from "../pages/admin/Categories";
import Orders from "../pages/admin/Orders";
import EditProduct from "../pages/admin/EditProduct";
import AddCategory from "../pages/admin/AddCategory";
import EditCategory from "../pages/admin/EditCategory";
import MyOrders from "../pages/shop/MyOrders";
import AdminRoute from "../components/auth/AdminRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/:id",
        element: <ProductDetails />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "order-success",
        element: <OrderSuccess />,
      },
      {
        path: "orders",
        element: <MyOrders />,
      },
      
    ],
  },

  {
    path: "/admin",
     element: (
    <AdminRoute>
      <AdminLayout />
    </AdminRoute>
  ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "products",
        element: <AdminProducts />,
      },
      {
        path: "products/edit/:id",
        element: <EditProduct />,
      }, 
      {
        path: "categories/new",
        element: <AddCategory />,
      },
      {
        path: "categories/edit/:id",
        element: <EditCategory />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
    ],
  },
]);