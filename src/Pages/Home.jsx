import About1 from "../Components/About/About1";
import Hero1 from "../Components/Banner/Hero1";
import Brand from "../Components/Brand/Brand";
import Contact1 from "../Components/Contact/Contact1";
import Faq from "../Components/Faq/Faq";
import Features from "../Components/Features/Features";
import Pricing from "../Components/Pricing/Pricing";
import Project1 from "../Components/Project/Project1";
import Services1 from "../Components/Services/Services1";
import Testimonial1 from "../Components/Testimonial/Testimonial1";

const Home = () => {
    return (
        <div className="home-page">
            <Hero1
                bgImg="/assets/images/hero-bg.png"
                SubTitle="QBix"
                Title="Connecting to the Innovative Future."
                Content="Your Partner in Immersive, Intelligent, and Interactive Solutions."
                BtnText="EXPLORE MORE"
                BtnLink="/about"
                Image="/assets/images/hero-thumb.png"
                VideoText="WATCH VIDEO"
            ></Hero1>
            <Features></Features>
            <About1
                MainImg="/assets/images/about-thumb.png"
                ImgTitle="BEST IT SOLUTION"
                SubTitle="QBix"
                Title="Revolutionizing Experiences Through Smart <span>Technology.</span>"
                Content="we blend creativity with code to build sustainable, scalable, and smart solutions for tomorrow’s challenges."
                listTitle="From Software to Smart Systems"
                BtnUrl="/about"
                BtnText="EXPLORE MORE"
            ></About1>
            <Services1></Services1>
            <Project1 
                bgImage="/assets/images/project-bg.png"
                ClassAdd="project-area"
            ></Project1>
            <Brand></Brand>
            <Pricing></Pricing>
            <Faq></Faq>
            <Contact1></Contact1>
        </div>
    );
};

export default Home;