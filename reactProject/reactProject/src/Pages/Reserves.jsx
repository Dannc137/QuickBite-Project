
import useScrollToTop from '../Hooks/useScrollToTop';
import SavedReserves from '../Components/SavedReserves.jsx';


export default function Reserves() {
  useScrollToTop();

  return (
    <>
      <SavedReserves />
    </>
  );
}