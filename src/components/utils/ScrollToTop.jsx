import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Memaksa browser kembali ke koordinat 0,0 (paling atas kiri)
    window.scrollTo(0, 0);
  }, [pathname]); // Akan jalan setiap kali path/halaman berubah

  return null;
};

export default ScrollToTop;