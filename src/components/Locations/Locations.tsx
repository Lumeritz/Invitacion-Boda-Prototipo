import { Clock, MapPin } from "lucide-react";

const Locations = () => {
  return (
    <section
      className="w-full py-24 md:py-32 bg-lumeritz-sage flex flex-col items-center 
      justify-center px-6"
    >
      <h2
        className="font-serif text-4xl md:text-5xl text-lumeritz-emerald mb-16 text-center 
        animate-fade-in-up"
      >
        Dónde & Cuándo
      </h2>

      {/* Contenedor de las Tarjetas */}
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full max-w-5xl">
        {/* Tarjeta: Ceremonia Religiosa */}
        <div className="flex-1 flex flex-col items-center text-center bg-lumeritz-pearl p-10 md:p-14 shadow-sm hover:shadow-md transition-shadow duration-300">
          <h3 className="font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-lumeritz-gold mb-6">
            Ceremonia Religiosa
          </h3>
          <p className="font-serif text-2xl md:text-3xl text-lumeritz-emerald mb-4">
            Templo de San Francisco
          </p>

          <div className="flex items-center gap-2 text-lumeritz-emerald/70 mb-2 font-sans text-sm">
            <Clock size={16} strokeWidth={1.5} />
            <span className="tracking-widest">18:00 HRS</span>
          </div>

          <p className="font-sans text-sm text-lumeritz-emerald/70 mb-8 leading-relaxed">
            Av. Benito Juárez 123, Centro Histórico, <br />
            Ciudad, Estado.
          </p>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-lumeritz-emerald text-lumeritz-emerald px-6 py-3 font-sans text-[10px] md:text-xs uppercase tracking-widest hover:bg-lumeritz-emerald hover:text-lumeritz-pearl transition-colors duration-300"
          >
            <MapPin size={16} strokeWidth={1.5} />
            Ver en Mapa
          </a>
        </div>

        {/* Tarjeta: Recepción */}
        <div className="flex-1 flex flex-col items-center text-center bg-lumeritz-pearl p-10 md:p-14 shadow-sm hover:shadow-md transition-shadow duration-300">
          <h3 className="font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-lumeritz-gold mb-6">
            Recepción
          </h3>
          <p className="font-serif text-2xl md:text-3xl text-lumeritz-emerald mb-4">
            Hacienda Los Encinos
          </p>

          <div className="flex items-center gap-2 text-lumeritz-emerald/70 mb-2 font-sans text-sm">
            <Clock size={16} strokeWidth={1.5} />
            <span className="tracking-widest">20:00 HRS</span>
          </div>

          <p className="font-sans text-sm text-lumeritz-emerald/70 mb-8 leading-relaxed">
            Carretera Nacional Km 245, <br />
            Ciudad, Estado.
          </p>

          {/* Botón con estilo invertido para destacar la fiesta */}
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-lumeritz-emerald bg-lumeritz-emerald text-lumeritz-pearl px-6 py-3 font-sans text-[10px] md:text-xs uppercase tracking-widest hover:bg-transparent hover:text-lumeritz-emerald transition-colors duration-300"
          >
            <MapPin size={16} strokeWidth={1.5} />
            Ver en Mapa
          </a>
        </div>
      </div>
    </section>
  );
};

export default Locations;
