const ParentsSection = () => {
  return (
    <section
      className="w-full py-24 md:py-32 bg-lumeritz-pearl flex flex-col items-center 
      justify-center text-center px-6"
    >
      <p
        className="font-sans text-xs md:text-sm tracking-[0.25em] uppercase text-lumeritz-gold 
        mb-16 animate-fade-in-up"
      >
        Con la bendición de nuestros padres
      </p>

      <div className="flex flex-col md:flex-row gap-16 md:gap-40">
        <div className="flex flex-col items-center">
          <h3
            className="font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase 
            text-lumeritz-emerald/60 mb-6"
          >
            Padres de la Novia
          </h3>
          <p className="font-serif text-2xl md:text-4xl text-lumeritz-emerald mb-2">
            Roberto García
          </p>
          <p className="font-serif text-2xl md:text-4xl text-lumeritz-emerald">
            Elena de García
          </p>
        </div>

        <div className="w-px h-12 bg-lumeritz-gold/30 mx-auto md:hidden" />

        <div className="flex flex-col items-center">
          <h3
            className="font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase 
            text-lumeritz-emerald/60 mb-6"
          >
            Padres del Novio
          </h3>
          <p className="font-serif text-2xl md:text-4xl text-lumeritz-emerald mb-2">
            Alejandro Martínez
          </p>
          <p className="font-serif text-2xl md:text-4xl text-lumeritz-emerald">
            Carmen de Martínez
          </p>
        </div>
      </div>

      <div className="w-12 h-px bg-lumeritz-gold mt-20 mb-12" />

      <p
        className="font-serif italic text-xl md:text-3xl text-lumeritz-emerald/90 max-w-3xl 
        leading-relaxed px-4 animate-fade-in-up"
      >
        "Nuestra historia continúa con un paso muy importante, y queremos
        compartir esta inmensa felicidad contigo."
      </p>
    </section>
  );
};

export default ParentsSection;
