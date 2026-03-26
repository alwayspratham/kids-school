import Gallerymt from "../../components/About/Gallerymt";

import StaticImageGrid from "../../components/About/Staticimagegrid";
import StaticPortfolio from "../../components/About/StaticPortfolio";
import Footer from "../../components/Footer";


function Gallery(){
    return(
        <>
        
        <Gallerymt/>
        <StaticPortfolio/>
        <StaticImageGrid/>
        
        <Footer/>
        </>
    )
}
export default Gallery;