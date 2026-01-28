import useScrollToTop from '../Hooks/useScrollToTop';
import MyAccount from '../Components/MyAccount';


export default function Account() {
  useScrollToTop();

  return (
    <>
      <MyAccount />
    </>
  );
}