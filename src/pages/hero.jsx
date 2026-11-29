import { useEffect, useRef } from 'react';
import Gallery from '../components/Gallery';
// import OurStory from '../components/OurStory';
import InstagramSection from '../components/InstagramSections';
import Header from '../components/Header';
import Footer from '../components/footer';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter';
import RewardsSection from '../components/RewardsSection';
import EventsSection from '../components/EventsSection';
import Signature from '../components/Signature';
import HeroSections from '../components/HeroSections';
import NewHeroSections from '../components/NewHeroSections';
// import FinalPage from '../components/finalPage';
import FinalPagefinal from '../components/FinalPagefinal';
import LocationMap from '../components/LocationMap';
// import Testing from '../components/testing';
// import Testing from '../components/testing';

const Hero = () => {
 

  return (
    <>

      <Header />
      {/* <main className="main-container"> */}
        {/* Header + Hero wrapped together so they share one viewport */}
        
        {/* <HeroSections/> */}
        <NewHeroSections/>
        <FinalPagefinal/>
        {/* <FinalPage/> */}
        
        

            {/* <Testing/> */}
        {/* <Testing/> */}


        {/* <OurStory /> */}

        {/* Signature Items Section */}
        {/* <Signature/> */}

        {/* <Gallery /> */}

        {/* <RewardsSection /> */}

        {/* <EventsSection /> */}


        {/* <InstagramSection /> */}

        {/* <LocationMap/> */}


        {/* <Newsletter /> */}

      {/* </main>  */}

      <Footer />

    </>

  );
};

export default Hero;