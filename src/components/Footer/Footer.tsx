const Footer = () => {
  return (
    <footer className="relative w-full h-[60vh] flex flex-col items-center justify-between py-12">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop"
          alt="Pareja caminando hacia el horizonte"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-lumeritz-pearl mt-12 text-center animate-fade-in-up">
        <p className="font-serif text-3xl md:text-5xl italic">
          Valeria & Mateo
        </p>
      </div>

      <div className="relative z-10 text-lumeritz-pearl text-center animate-fade-in-up">
        <p className="font-sans text-lg md:text-xl tracking-widest uppercase">
          Gracias por acompañarnos
        </p>
      </div>

      <div className="relative z-10 flex flex-col items-center text-lumeritz-gold/80 mb-4">
        <span className="font-serif text-xl tracking-[0.2em]">
          EsLu Creations
        </span>
        <span className="font-sans text-[8px] uppercase tracking-[0.3em]">
          Invitaciones Digitales
        </span>
      </div>
    </footer>
  );
};

export default Footer;
