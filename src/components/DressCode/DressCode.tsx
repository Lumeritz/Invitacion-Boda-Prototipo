const DressCode = () => {
  return (
    <section
      className="w-full py-24 md:py-32 bg-lumeritz-pearl flex flex-col items-center 
      justify-center px-6 text-center"
    >
      <div className="mb-16 flex flex-col items-center">
        <h2 className="font-serif text-4xl md:text-5xl text-lumeritz-emerald mb-4 animate-fade-in-up">
          Código de Vestimenta
        </h2>
        <div className="w-24 h-px bg-lumeritz-gold/60" />
      </div>

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full max-w-4xl animate-fade-in-soft">
        <div
          className="flex-1 relative border border-lumeritz-gold/30 p-10 md:p-14 flex flex-col items-center group 
          hover:border-lumeritz-gold/60 transition-colors duration-500"
        >
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-lumeritz-gold/60 m-2" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-lumeritz-gold/60 m-2" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-lumeritz-gold/60 m-2" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-lumeritz-gold/60 m-2" />

          <span className="font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase text-lumeritz-emerald/60 mb-6">
            Para Ellas
          </span>
          <span className="font-serif text-3xl md:text-4xl text-lumeritz-emerald mb-6">
            Vestido Largo
          </span>
          <div className="w-8 h-px bg-lumeritz-emerald/30 mb-6 group-hover:w-16 transition-all duration-500" />
          <p className="font-sans text-xs md:text-sm text-lumeritz-emerald/70 leading-relaxed max-w-62.5">
            Sugerimos tonos de temporada. Te pedimos amablemente{" "}
            <span className="font-medium text-lumeritz-emerald">
              reservar el color blanco
            </span>{" "}
            exclusivamente para la novia.
          </p>
        </div>

        <div className="flex-1 relative border border-lumeritz-gold/30 p-10 md:p-14 flex flex-col items-center group hover:border-lumeritz-gold/60 transition-colors duration-500">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-lumeritz-gold/60 m-2" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-lumeritz-gold/60 m-2" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-lumeritz-gold/60 m-2" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-lumeritz-gold/60 m-2" />

          <span className="font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase text-lumeritz-emerald/60 mb-6">
            Para Ellos
          </span>
          <span className="font-serif text-3xl md:text-4xl text-lumeritz-emerald mb-6">
            Traje Formal
          </span>
          <div className="w-8 h-px bg-lumeritz-emerald/30 mb-6 group-hover:w-16 transition-all duration-500" />
          <p className="font-sans text-xs md:text-sm text-lumeritz-emerald/70 leading-relaxed max-w-62.5">
            Traje oscuro, camisa de vestir y corbata.{" "}
            <br className="hidden md:block" />
            (El uso de moño o smoking es opcional).
          </p>
        </div>
      </div>
    </section>
  );
};

export default DressCode;
