import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import SectionFive from "../components/sections/sectionFive/SectionFive";
import SectionFour from "../components/sections/sectionFour/SectionFour";
import SectionOne from "../components/sections/sectionOne/SectionOne";
import SectionThree from "../components/sections/sectionThree/SectionThree";
import SectionTwo from "../components/sections/sectionTwo/SectionTwo";
import LmsServices from "../components/lms/LmsServices";
import LmsPortfolio from "../components/lms/LmsPortfolio";

const Home = () => {
	return <div>
		<Header />
		<SectionOne />
		<SectionTwo />
		<SectionThree />
		<LmsServices />
		<LmsPortfolio />
		<SectionFive />
		<SectionFour />
		<Footer /> 
	</div>;
};

export default Home;
