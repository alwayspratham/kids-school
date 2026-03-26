import Maintitle from "../components/Maintitle";
import EnrollmentSection from "../components/Admission/EnrollmentSection";
import Feesection from "../components/Admission/Feesection";
import Footer from "../components/Footer";

function Admission(){
    return(
        <>
        <Maintitle title={"Admission"}/>
        <EnrollmentSection/>
        <Feesection/>
        <Footer/>

        </>
    );
}
export default Admission;