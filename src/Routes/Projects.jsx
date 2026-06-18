import Footer from "../Components/Footer/Footer";
import HeroProjects from "../Components/HeroGeneric/HeroGeneric";
import Navbar from "../Components/Navbar/Navbar";
import ProjectCard from "../Components/ProjectCard/ProjectCard";

export default function Projects() {
    return (
        <>
          <Navbar />
          <HeroProjects heading="Proyectos" text="Mis Proyectos"/>
          <ProjectCard />
          <Footer />
        </>
    )
}