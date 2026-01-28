
import useScrollToTop from '../Hooks/useScrollToTop';
import MyOrders from '../Components/MyOrders';


export default function Orders() {
  useScrollToTop();

  return (
    <>
      <MyOrders />
    </>
  );
}