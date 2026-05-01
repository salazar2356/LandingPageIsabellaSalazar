type SectionTitleProps = {
  title: string;
};

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className=" py-10 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <h2 className="text-[48px] md:text-[96px] font-bold leading-[0.95] text-white/20 whitespace-pre-line">
          {title}
        </h2>
      </div>

      
    </div>

    
  );
}