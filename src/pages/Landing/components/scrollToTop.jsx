import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top every time the route changes
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Change to "auto" for instant scroll
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
