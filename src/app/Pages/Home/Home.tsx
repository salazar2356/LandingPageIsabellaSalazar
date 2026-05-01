import React from 'react';

// RUTAS DE TUS ASSETS
import miFoto from "../../../assets/foto.jpeg"; 
import miVideo from "../../../assets/Pitch.mp4";

interface HomeProps {
  navigation?: React.ReactNode;
}

export default function Home({ navigation }: HomeProps) {
  return (
    <section className="relative w-full min-h-screen text-white flex flex-col items-center bg-[#030018]">
      
      {/* 1. TÍTULO GRANDE SUPERIOR (Estilo Projects) */}
      <div className="w-full pt-20 pb-10 flex justify-center">
        <h1 className="text-[120px] font-light tracking-[0.2em] uppercase opacity-90">
          UX/DEV
        </h1>
      </div>

      {/* 2. NAVEGACIÓN (Debajo del título principal) */}
      <div className="mb-16 z-50">
        {navigation}
      </div>

      {/* CONTENEDOR UNIFICADO ALINEADO */}
      <div className="w-full max-w-6xl mx-auto px-8">
        
        {/* SECCIÓN: FOTO + TEXTO */}
        <div className="pb-20 flex flex-col md:flex-row items-center gap-16">
          
          {/* LADO IZQUIERDO: FOTO */}
          <div className="w-full md:w-1/2 aspect-[4/3] bg-white/5 backdrop-blur-xl rounded-[40px] overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center">
            <img 
              src={miFoto} 
              alt="Isabella Salazar" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* LADO DERECHO: TEXTO HELLO */}
          <div className="w-full md:w-1/2">
            <h2 className="text-[70px] font-bold mb-6 leading-none">Hello!</h2>
            
            <div className="space-y-8 text-[1.1rem] leading-relaxed text-gray-200">
              <p className="font-light">
                "I am an <span className="text-white font-bold">Interactive Media and Industrial Designer</span> specializing in <span className="text-white font-bold">UX Design and Frontend Development.</span> I bridge the gap between physical intuition and digital systems by crafting experiences that are as functional as they are aesthetically professional."
              </p>

              <p className="font-light">
                My process is rooted in <span className="text-white font-bold">user research and human-centered methodologies</span>, from conducting in-depth interviews to defining complex architectures. I don't just design interfaces; I build them. I specialize in developing high-impact web and mobile applications, translating research insights into clean, responsive Frontend code."
              </p>
            </div>
          </div>
        </div>

        {/* SECCIÓN: VIDEO (Mismo ancho que la sección superior) */}
        <div className="pb-32">
          <div className="w-full rounded-[40px] overflow-hidden shadow-2xl border border-white/10 bg-black/20">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-auto block"
            >
              <source src={miVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

      </div>
    </section>
  );
}