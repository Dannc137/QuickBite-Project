import MenuPage from "../Components/MenuPage.jsx";
import useScrollToTop from '../Hooks/useScrollToTop';


export default function Menu() {
  useScrollToTop();

  return (
    <>
      <MenuPage/>
    </>
  );
}