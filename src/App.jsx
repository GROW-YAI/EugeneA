import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Landing from "./pages/Landing";
import TrackOrder from "./pages/TrackOrder";
import ProductPage from "./pages/ProductPage";
// import Auth from "./pages/Auth";
import FarmerDashboard from "./pages/FarmerDashboard";
import About from "./pages/About";
import ProductDetails from "./pages/ProductDetails";
import Payment from "./pages/Payment";
import Confirmation from "./pages/Confirmation";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<FarmerDashboard />} />
          <Route path="about" element={<About />} />
          <Route path="track-order" element={<TrackOrder />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="product-details/:id" element={<ProductDetails />} />

          {/* 👇 Fix blank page on /product-details */}
          <Route path="product-details" element={<Navigate to="/products" replace />} />

          {/* <Route path="auth" element={<Auth />} /> */}
          <Route path="payment" element={<Payment />} />
          <Route path="confirmation" element={<Confirmation />} />

          {/* Catch-all for unmatched URLs */}
          <Route path="*" element={<div className="p-8 text-center text-gray-600">Page not found</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
