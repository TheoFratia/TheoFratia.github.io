import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Une nouvelle page s'ouvre en haut ; changer un filtre ne fait pas défiler
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default ScrollToTop;
