type ProjectCardProps = {
  title: string;
  description: React.ReactNode; // 👈 IMPORTANTE (ya no string)
  images: string[];
  reverse?: boolean;
};

export default function ProjectCard({
  title,
  description,
  images,
  reverse = false,
}: ProjectCardProps) {
  return (
    <div className="w-full bg-[#f5f5f5] rounded-[28px] px-8 md:px-12 lg:px-16 py-10 md:py-14 shadow-[0_10px_40px_rgba(0,0,0,0.12)]">
      
      <div
        className={`grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* TEXTO */}
        <div className="flex flex-col justify-center">
          <h3
            className="text-[54px] md:text-[86px] lg:text-[96px] font-bold leading-[0.92] text-[#1e1e1e]"
            style={{ textShadow: "8px 8px 0 rgba(0,0,0,0.08)" }}
          >
            {title}
          </h3>

          <div className="mt-6 text-sm md:text-base lg:text-lg text-[#1e1e1e] max-w-2xl leading-relaxed">
            {description}
          </div>
        </div>

        {/* IMÁGENES (LAYOUT CORREGIDO 👇) */}
        <div className="grid grid-cols-2 gap-4 md:gap-5">
          
          {/* Arriba izquierda */}
          <div className="rounded-2xl overflow-hidden bg-neutral-300 h-40">
            <img
              src={images[0]}
              alt={`${title} 1`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Arriba derecha */}
          <div className="rounded-2xl overflow-hidden bg-neutral-300 h-40">
            <img
              src={images[1]}
              alt={`${title} 2`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Abajo (grande) */}
          <div className="col-span-2 rounded-2xl overflow-hidden bg-neutral-300 h-48">
            <img
              src={images[2]}
              alt={`${title} 3`}
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </div>
  );
}