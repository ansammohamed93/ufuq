import Hero from "../sections/Hero.jsx";
import Rail from "../sections/Rail.jsx";
import Budget from "../sections/Budget.jsx";
import Spotlight from "../sections/Spotlight.jsx";
import Types from "../sections/Types.jsx";
import Details from "../sections/Details.jsx";
import Panorama from "../sections/Panorama.jsx";
import Plan from "../sections/Plan.jsx";
import Availability from "../sections/Availability.jsx";
import Studio from "../sections/Studio.jsx";
import Voices from "../sections/Voices.jsx";
import Viewing from "../sections/Viewing.jsx";
import "../styles/home.css";

export default function Home() {
  return (
    <>
      <Hero />
      <Rail />
      <Budget />
      <Spotlight />
      <Types />
      <Details />
      <Panorama />
      <Plan />
      <Availability />
      <Studio />
      <Voices />
      <Viewing />
    </>
  );
}
