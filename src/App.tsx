import OrderPanel from "./components/menu/OrderPanel";
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import CategoryMenu from "./pages/CategoryMenu";
import SubcategoryMenu from "./pages/SubcategoryMenu";
import SplashScreen from "./components/layout/SplashScreen";
import { OrderProvider } from "./context/OrderContext";

function AppContent() {
  const location = useLocation();

  const [showSplash, setShowSplash] = useState(
    location.pathname === "/"
  );

  useEffect(() => {
    if (!showSplash) return;

    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [showSplash]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/menu/:category"
          element={<CategoryMenu />}
        />
        <Route
          path="/menu/:category/:subcategory"
          element={<SubcategoryMenu />}
        />
        <Route
          path="/menu/:category/:subcategory/:option"
          element={<SubcategoryMenu />}
        />
      </Routes>

      {showSplash && <SplashScreen />}

      <OrderPanel />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <AppContent />
      </OrderProvider>
    </BrowserRouter>
  );
}