import Footer from "../Components/Footer.jsx";
import CheckoutPage from "../Components/CheckoutPage.jsx";  
import useScrollToTop from '../Hooks/useScrollToTop.js';
import CartPanel from "../Components/CartPanel.jsx";

export default function Checkout() {
  useScrollToTop(); 

  return (
    <>
      <CheckoutPage />
    </>
  );
}