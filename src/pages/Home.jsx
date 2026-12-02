import Container from '../components/layout/Container';
import PageTransition from '../components/layout/PageTransition';
import AnimatedSection from '../components/layout/AnimatedSection';
import GridBackground from '../components/ui/GridBackground';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import ProjectCard from '../components/ui/ProjectCard';
import HeroWorkspace from '../components/ui/HeroWorkspace';
import { projects } from '../data/projects';
import AchievementsSection from '../components/ui/AchievementsSection';
import EducationSection from '../components/ui/EducationSection';
import TechStack from '../components/ui/TechStack';

export default function Home() {
  const featuredProject = projects[0];

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
        <GridBackground />
        <Container className="w-full relative z-10 flex">
          <div className="flex flex-col lg:flex-row items-stretch w-full gap-12 lg:gap-8">
            
            {/* Left Column (45%) */}
            <div className="w-full lg:w-[45%] flex flex-col justify-start pt-0 mt-0 lg:pt-8 lg:mt-0">
              <AnimatedSection>
                <div className="max-w-2xl">
                  {/* Premium Silver Text Effect */}
                  <h1 className="text-[34px] md:text-[42px] lg:text-[56px] xl:text-[64px] font-bold tracking-tight mb-4 leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white via-[#f4f4f5] to-[#a1a1aa] drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                    Vivek Katapally
                  </h1>
                  
                  <p className="text-[18px] lg:text-[20px] text-[#e4e4e7] font-medium mb-4 tracking-wide">
                    Full Stack Developer
                  </p>
                  
                  <p className="text-[16px] lg:text-[18px] text-text-muted leading-relaxed mb-10 max-w-lg">
                    Building thoughtful software with modern web technologies. Focus on clean architecture and exceptional user experience.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <Button href="/projects" showArrow>View Projects</Button>
                    <Button variant="secondary" href="/contact">Reach Out</Button>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column (55%) */}
            <div className="w-full lg:w-[55%] hidden md:flex flex-col justify-center">
              <HeroWorkspace />
            </div>

          </div>
        </Container>
      </section>

      {/* Featured Project */}
      <section className="py-24 md:py-32 bg-surface/30 border-t border-white/5">
        <Container>
          <AnimatedSection>
            <SectionTitle 
              title="Featured Work" 
              subtitle="A look at my most recent product build."
            />
            
            <div className="mt-16">
              <ProjectCard project={featuredProject} />
            </div>
          </AnimatedSection>
        </Container>
      </section>

      <AchievementsSection />

      <EducationSection />

      {/* Tech Stack Section */}
      <TechStack />
    </PageTransition>
  );
}
