type ContactProps = {
  navigation: React.ReactNode;
};

export default function Contact({ navigation }: ContactProps) {
  return (
    <div className="min-h-screen w-full bg-[#030018] text-white px-8 py-16 flex flex-col items-center justify-start selection:bg-[#D6FF41] selection:text-black">
      
      {/* HEADER */}
      <div className="flex flex-col items-center">
        <h1 className="font-extralight text-[80px] md:text-[120px] text-center mb-12 tracking-wide uppercase">
          CONTACT
        </h1>

        <div className="mt-8 mb-20">
          {navigation}
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="max-w-2xl w-full bg-white/5 border border-white/10 rounded-[40px] p-10 md:p-16 text-center backdrop-blur-sm shadow-2xl">
        <p className="text-lg md:text-xl leading-relaxed text-white/80">
          I’m always open to new opportunities, collaborations, and creative projects. 
          Whether you’re looking to build a digital product, improve a user experience, 
          or bring an idea to life, feel free to reach out.
        </p>

        <div className="mt-12 space-y-6 text-base md:text-lg">
          {/* Email */}
          <div className="group">
            <p className="text-white/50 text-sm uppercase tracking-widest mb-1">Email</p>
            <a 
              href="mailto:isasalazar2356@email.com" 
              className="text-xl md:text-2xl font-medium hover:text-[#D6FF41] transition-colors duration-300"
            >
              isasalazar2356@email.com
            </a>
          </div>

          {/* Cel */}
          <div className="group">
            <p className="text-white/50 text-sm uppercase tracking-widest mb-1">Phone</p>
            <p className="text-xl md:text-2xl font-medium">315 336 7744</p>
          </div>

          {/* LinkedIn */}
          <div className="group">
            <p className="text-white/50 text-sm uppercase tracking-widest mb-1">LinkedIn</p>
            <a 
              href="https://www.linkedin.com/in/isabella-salazar-2b385120a/" 
              target="_blank" 
              rel="noreferrer"
              className="text-xl md:text-2xl font-medium text-[#D6FF41] hover:underline flex items-center justify-center gap-2 transition-all"
            >
              Connect with me <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}