import About from "../Components/About";
import Hero from "../Components/Hero"
import Links from "../Components/Links";
import useScrollToTop from '../Hooks/useScrollToTop';


export default function Home() {
  useScrollToTop();

  return (
    <>
      <Hero />
      <Links/>
      <About/>
    </>
  );
}