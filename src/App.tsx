
import MainLayout from './components/layout/mainLayout';
import HeroSection from './components/sections/heroSection';
import AboutSection from './components/sections/aboutSection';
import ExperienceSection from './components/sections/experienceSection';
import ProjectsSection from './components/sections/projectSection';
import SkillsSection from './components/sections/skillSection';
import ContactSection from './components/sections/contactSection';
import './styles/global.css';

function App() {
  return (
    <MainLayout>
      <HeroSection id="home" />
      <AboutSection id="about" />
      <ExperienceSection id="experience" />
      <ProjectsSection id="projects" />
      <SkillsSection id="skills" />
      <ContactSection id="contact" />
    </MainLayout>
  );
}

export default App;