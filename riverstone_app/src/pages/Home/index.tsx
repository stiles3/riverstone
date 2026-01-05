import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import Banner from "./Banner";
import Faq from "./Faq";

const Home = () => {
  return (
    <div className="w-100">
      <Navbar />
      <Banner />
      <Faq />
      <Footer />
    </div>
  );
};
export default Home;
