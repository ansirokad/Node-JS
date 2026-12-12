import Category from "../components/Category.jsx";
import HeroSection from "../components/HeroSection.jsx"
import DealsToday from "../components/DealsToday.jsx"
import Gift from "../components/Gift.jsx"
import Seller from "../components/Seller.jsx"
import MostView from "../components/Mostview.jsx";
import Brand from "../components/Brand.jsx";

function Home(){
    return(
        <>
        <HeroSection/>
        <Category/>
        <DealsToday/>
        <Gift/>
        <Seller/>
        <MostView/>
        <Brand/>
        </>
    )
}

export default Home;