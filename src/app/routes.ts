import { createBrowserRouter } from "react-router";
import Root from "./layouts/Root";
import Landing from "./pages/Landing";
import ProductListing from "./pages/ProductListing";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import UserProfile from "./pages/UserProfile";
import FarmerDashboard from "./pages/FarmerDashboard";
import AdminPanel from "./pages/AdminPanel";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import FeatureGuide from "./components/FeatureGuide";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: "products", Component: ProductListing },
      { path: "product/:id", Component: ProductDetails },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "profile", Component: UserProfile },
      { path: "farmer-dashboard", Component: FarmerDashboard },
      { path: "admin", Component: AdminPanel },
      { path: "login", Component: Login },
      { path: "guide", Component: FeatureGuide },
      { path: "*", Component: NotFound },
    ],
  },
]);