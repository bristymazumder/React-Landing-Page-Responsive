import { Container } from "../shared/Container"
import About from "../../../public/assets/about_us.jpg";
import { Title } from "../shared/Title";
import { Paragraph } from "../shared/Paragraph";
import { Info } from "../cards/info";

export const AboutUs = () => {
    return (
    <section id="about-us">
        <Container className="flex flex-col md:flex-row gap-10 lg:gap-12 items-center">
            <div className="w-full md:w-5/12 lg:w-1/2">
                <div className="w-full h-80 sm:h-96 relative">
                    <img src={About} 
                    className="w-full h-full object-cover rounded-3xl shadow-lg relative z-10"
                    alt="About Our Mission"/> 
                </div>
            </div>
            <div className="w-full md:w-7/12 lg:w-1/2 flex flex-col">
            <Title> About Our AI Solution</Title>
            <Paragraph> 
                We are on a mission to empower businesses with transformative AI
                technology. Our team of experts combines industry‑leading research
                with innovative algorithms to deliver a platform that adapts to your
                unique needs. Join us and lead the digital revolution in your
                industry.
            </Paragraph>

            <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl ">
                <Info title= "Mission" description="Something generic">
                    <svg 
                         xmlns="http://www.w3.org/2000/svg" 
                         fill="none" 
                         viewBox="0 0 24 24" 
                         stroke-width="1.5" 
                         stroke="currentColor" 
                         className="size-6"
                         >
                         <path 
                         stroke-linecap="round" 
                         stroke-linejoin="round" 
                         d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" 
                         />
                    </svg>
                </Info>

                <Info title= "Mission" description="Something generic">
                    <svg xmlns="http://www.w3.org/2000/svg" 
                         fill="none" 
                         viewBox="0 0 24 24" 
                         stroke-width="1.5" 
                         stroke="currentColor" 
                         className="size-6"
                         >
                         <path 
                         stroke-linecap="round" 
                         stroke-linejoin="round" 
                         d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" 
                         />
                    </svg>
                </Info>
            </div>

            </div>
        </Container>
    </section>
    );
};