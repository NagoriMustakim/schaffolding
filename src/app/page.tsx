import AboutUs from "./components/Aboutus";
import ChooseUs from "./components/Chooseus";
import Hero from "./components/Hero";
import Map from "./components/map";
import Service from "./components/Service";
import Testimonials from "./components/Testimonal";

export default function Home() {
  return (
    <>
    <Hero/>
    <AboutUs/>
    <ChooseUs/>
    <Service/>
    <Testimonials/>
    <Map/>
    </>
  );
}