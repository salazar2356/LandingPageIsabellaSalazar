import React from "react";
import SectionTitle from "../../Pages/Projects/sectionTitle";

// Assets (Mantén tus importaciones actuales...)
import fondoProjects from "../../../assets/fondoProjects.png";
import jm1 from "../../../assets/jm1.png";
import jm2 from "../../../assets/jm2.png";
import jm3 from "../../../assets/jm3.png";
import jm4 from "../../../assets/jm4.png";
import Pop1 from "../../../assets/Pop1.png";
import Pop2 from "../../../assets/Pop2.png";
import Pop3 from "../../../assets/Pop3.png";
import Milo1 from "../../../assets/milo1.png";
import Milo2 from "../../../assets/milo2.png";
import Milo3 from "../../../assets/milo3.png";
import Sak1 from "../../../assets/sak1.png";
import Sak2 from "../../../assets/sak2.png";
import Sak3 from "../../../assets/sak3.png";
import Cat1 from "../../../assets/cat1.png";
import Cat2 from "../../../assets/cat2.png";
import Cat3 from "../../../assets/cat3.png";
import Capy1 from "../../../assets/capy1.png";
import Capy2 from "../../../assets/capy2.jpg";
import Capy3 from "../../../assets/capy3.png";
import Lumi1 from "../../../assets/lumi1.png";
import Lumi2 from "../../../assets/lumi2.png";
import Lumi3 from "../../../assets/lumi3.png";
import Brand1 from "../../../assets/brand1.png";
import Brand2 from "../../../assets/brand2.png";
import Brand3 from "../../../assets/brand3.png";

// --- COMPONENTE PROJECT CARD ---
type ProjectCardProps = {
  title: string;
  description: React.ReactNode;
  images: string[];
  reverse?: boolean;
};

function ProjectCard({ title, description, images, reverse = false }: ProjectCardProps) {
  return (
    <div className="w-full bg-transparent px-8 md:px-12 lg:px-16 py-10 md:py-14">
      <div className={`grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="flex flex-col justify-center">
          <h3 className="text-[54px] md:text-[86px] lg:text-[96px] font-bold leading-[0.92] text-white" style={{ textShadow: "8px 8px 0 rgba(0,0,0,0.2)" }}>
            {title}
          </h3>
          <div className="mt-6 text-sm md:text-base lg:text-lg text-white/90 max-w-2xl leading-relaxed">
            {description}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-5">
          <div className="rounded-2xl overflow-hidden bg-neutral-800 h-40">
            <img src={images[0]} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden bg-neutral-800 h-40">
            <img src={images[1]} alt={title} className="w-full h-full object-cover" />
          </div>
          <div className="col-span-2 rounded-2xl overflow-hidden bg-neutral-800 h-48">
            <img src={images[2]} alt={title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- PÁGINA PRINCIPAL ---
export default function Projects({ navigation }: { navigation?: React.ReactNode }) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const BehanceLink = () => (
    <p className="mt-6 text-[#D6FF41] font-bold group-hover:underline">
      View project on Behance →
    </p>
  );

  return (
    <div className="w-full bg-[#030018] text-white">
      <style>{`
        html { scroll-behavior: smooth; }
        .project-card-container {
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 40px;
          transition: all 0.4s ease;
          display: block;
          text-decoration: none;
        }
        .project-card-container:hover {
          transform: translateY(-8px);
          background-color: rgba(255, 255, 255, 0.08);
          border-color: #D6FF41;
        }
        .index-link {
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-block;
        }
        .index-link:hover {
          color: #D6FF41;
          transform: translateX(5px);
        }
      `}</style>

      {/* HERO / INDEX DESGLOSADO */}
      <div className="w-full min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${fondoProjects})` }}>
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex flex-col items-center">
            <h1 className="font-extralight text-[80px] md:text-[120px] text-center mb-12 tracking-wide uppercase">PROJECTS</h1>
            <div className="mt-8 mb-20">{navigation}</div>
          </div>

          <div className="w-full">
            <h2 className="text-[56px] md:text-[120px] font-bold leading-none opacity-20">INDEX</h2>
            <div className="mt-4 border-t border-white/20 w-full max-w-5xl" />
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-20">
              {/* UX */}
              <div>
                <p className="text-[#D6FF41] text-xs uppercase tracking-widest mb-3 font-bold">01. UX Research & Strategy</p>
                <div className="flex flex-col space-y-2 text-2xl md:text-3xl font-medium">
                  <span className="index-link" onClick={() => scrollToSection('jm')}>Jaramillo Mora</span>
                  <span className="index-link" onClick={() => scrollToSection('ramo')}>Ramo</span>
                </div>
              </div>

              {/* INDUSTRIAL */}
              <div>
                <p className="text-[#D6FF41] text-xs uppercase tracking-widest mb-3 font-bold">02. Industrial Design</p>
                <div className="flex flex-col space-y-2 text-2xl md:text-3xl font-medium">
                  <span className="index-link" onClick={() => scrollToSection('milo')}>MILO</span>
                  <span className="index-link" onClick={() => scrollToSection('sakura')}>Sakura</span>
                  <span className="index-link" onClick={() => scrollToSection('catbeard')}>CatBeard</span>
                </div>
              </div>

              {/* WEB */}
              <div>
                <p className="text-[#D6FF41] text-xs uppercase tracking-widest mb-3 font-bold">03. Web Development</p>
                <div className="flex flex-col space-y-2 text-2xl md:text-3xl font-medium">
                  <span className="index-link" onClick={() => scrollToSection('capy')}>Capy Web</span>
                  <span className="index-link" onClick={() => scrollToSection('luminy')}>Luminy</span>
                </div>
              </div>

              {/* BRANDING */}
              <div>
                <p className="text-[#D6FF41] text-xs uppercase tracking-widest mb-3 font-bold">04. Branding</p>
                <div className="flex flex-col space-y-2 text-2xl md:text-3xl font-medium">
                  <span className="index-link" onClick={() => scrollToSection('branding')}>Visual Identity Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIONES DE PROYECTOS */}
      
      {/* SECCIÓN 1: UX */}
      <SectionTitle title={"UX Research\n& Strategy"} />
      <div className="max-w-7xl mx-auto px-8 lg:px-16 space-y-24 py-24">
        <div id="jm" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/227819111/Tu-camino-a-casa-UXUI-Design" target="_blank" className="project-card-container group">
            <ProjectCard
              title="Jaramillo Mora"
              description={<>A digital solution to guide homebuyers through every stage... <BehanceLink /></>}
              images={[jm1, jm2, jm3, jm4]}
            />
          </a>
        </div>
        <div id="ramo" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/198136521/Pop-Coins-con-Ramo" target="_blank" className="project-card-container group">
            <ProjectCard
              title="Ramo"
              description={<>UX Strategy for a specialized snack sales channel. <BehanceLink /></>}
              images={[Pop3, Pop2, Pop1]}
              reverse
            />
          </a>
        </div>
      </div>

      {/* SECCIÓN 2: INDUSTRIAL */}
      <SectionTitle title={<>Industrial & <br /> Product Design</>} />
      <div className="max-w-7xl mx-auto px-8 lg:px-16 space-y-24 py-24">
        <div id="milo" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/239426631/MILO-Juguete-Robot" target="_blank" className="project-card-container group">
            <ProjectCard
              title="MILO"
              description={<>Interactive pet robot for learning and play. <BehanceLink /></>}
              images={[Milo1, Milo2, Milo3]}
            />
          </a>
        </div>
        <div id="sakura" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/224231213/Lab-40" target="_blank" className="project-card-container group">
            <ProjectCard
              title="Sakura"
              description={<>3D modeling floral concept series. <BehanceLink /></>}
              images={[Sak1, Sak2, Sak3]}
              reverse
            />
          </a>
        </div>
        <div id="catbeard" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/248560523/Cat-furniture" target="_blank" className="project-card-container group">
            <ProjectCard
              title="Cat beard"
              description={<>Pirate-themed modular cat furniture. <BehanceLink /></>}
              images={[Cat1, Cat2, Cat3]}
            />
          </a>
        </div>
      </div>

      {/* SECCIÓN 3: WEB */}
      <SectionTitle title={<>Web & App Development</>} />
      <div className="max-w-7xl mx-auto px-8 lg:px-16 space-y-24 py-24">
        <div id="capy" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/213734287/CAPY-WEB" target="_blank" className="project-card-container group">
            <ProjectCard
              title="Capy Web"
              description={<>Frontend development for a finance tracking web app. <BehanceLink /></>}
              images={[Capy1, Capy2, Capy3]}
            />
          </a>
        </div>
        <div id="luminy" className="scroll-mt-32">
          <a href="https://www.behance.net/gallery/248551363/Luminy" target="_blank" className="project-card-container group">
            <ProjectCard
              title="Luminy"
              description={<>Smart mini-greenhouse interface and emotional lighting system. <BehanceLink /></>}
              images={[Lumi1, Lumi2, Lumi3]}
              reverse
            />
          </a>
        </div>
      </div>

      {/* SECCIÓN 4: BRANDING */}
      <SectionTitle title={<>Visual Identity & Branding</>} />
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24">
        <div id="branding" className="scroll-mt-32">
          <div className="project-card-container group">
            <ProjectCard
              title="Branding"
              description={<>Corporate identity systems and event branding. <BehanceLink /></>}
              images={[Brand1, Brand2, Brand3]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}