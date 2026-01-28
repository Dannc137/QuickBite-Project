import ReservationPage from "../Components/ReservationPage.jsx";
import useScrollToTop from '../Hooks/useScrollToTop';

export default function Reservations() {
  useScrollToTop();
  
  return (
    <>
      <ReservationPage />
    </>
  );
}