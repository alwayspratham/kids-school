
import Maintitle from "../../components/About/Maintitle";
import VisionFeatures from "../../components/About/VisionFeatures";
import AboutSection from "../../components/About/AboutScection";
import AcademicOffer from "../../components/About/Academicoffer";
import CurriculumCarousel from "../../components/About/CurriculumCarousel";
import FaqAccordion from "../../components/About/FaqAccordion";
import Testimonial from "../../components/About/Testimonial";
import Footer from "../../components/Footer";

export default  function About_us(){
    return(
        <>
         
         <Maintitle/>
         <VisionFeatures/>
         <AboutSection/>
         <AcademicOffer/>
         <CurriculumCarousel/>
         <FaqAccordion/>
         <Testimonial/>
         <Footer/>
        </>
       

    )
}