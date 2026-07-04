import { Check } from "lucide-react";
import { useState, type SyntheticEvent } from "react";

const RSVP = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [attending, setAttending] = useState<string>("yes");
  const [guestCount, setGuestCount] = useState<number>(1);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <section
      className="w-full py-24 md:py-32 bg-lumeritz-emerald flex flex-col 
      items-center justify-center px-6 text-center"
    >
      <h2 className="font-serif text-4xl md:text-5xl text-lumeritz-pearl mb-4 animate-fade-in-up">
        Confirmación de Asistencia
      </h2>
      <p
        className="font-sans text-xs md:text-sm tracking-[0.2em] uppercase 
        text-lumeritz-gold mb-16 animate-fade-in-up"
      >
        Por favor, confírmanos antes del 15 de Noviembre
      </p>

      {status === "success" ? (
        <div
          className="flex flex-col items-center justify-center max-w-md animate-fade-in-up p-8 
          border border-lumeritz-gold/30"
        >
          <div
            className="w-12 h-12 rounded-full border border-lumeritz-gold flex items-center 
            justify-center mb-6 text-lumeritz-gold"
          >
            <Check size={24} strokeWidth={1.5} />
          </div>
          <h3 className="font-serif text-2xl text-lumeritz-pearl mb-2">
            ¡Gracias por confirmar!
          </h3>
          <p className="font-sans text-sm text-lumeritz-pearl/70 leading-relaxed">
            Hemos enviado tu respuesta a los novios. ¡Nos vemos en la
            celebración!
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg flex flex-col gap-10 text-left animate-fade-in-soft"
        >
          <div className="flex flex-col relative">
            <input
              type="text"
              id="fullName"
              required
              placeholder="Nombre y Apellido"
              className="w-full bg-transparent border-0 border-b border-lumeritz-gold/40 py-3 
              text-lumeritz-pearl font-sans text-sm focus:outline-none focus:border-lumeritz-gold focus:ring-0 transition-colors peer placeholder-transparent"
            />
            <label
              htmlFor="fullName"
              className="absolute left-0 top-3 text-lumeritz-pearl/50 font-sans text-sm 
              transition-all duration-300 peer-focus:-top-4 peer-focus:text-xs 
              peer-focus:text-lumeritz-gold peer-valid:-top-4 peer-valid:text-xs 
              peer-valid:text-lumeritz-gold"
            >
              Nombre Completo
            </label>
          </div>

          <div className="flex flex-col gap-4">
            <p
              className="text-lumeritz-pearl/50 font-sans text-xs uppercase 
              tracking-widest mb-2"
            >
              ¿Asistirás?
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <label
                className={`flex-1 flex items-center justify-center p-3 border cursor-pointer 
                  transition-colors duration-300 ${
                    attending === "yes"
                      ? "border-lumeritz-gold text-lumeritz-gold"
                      : "border-lumeritz-gold/20 text-lumeritz-pearl/50 hover:border-lumeritz-gold/50"
                  }`}
              >
                <input
                  type="radio"
                  name="attending"
                  value="yes"
                  className="hidden"
                  checked={attending === "yes"}
                  onChange={() => setAttending("yes")}
                />
                <span className="font-sans text-xs tracking-widest uppercase">
                  Sí, ahí estaré
                </span>
              </label>

              <label
                className={`flex-1 flex items-center justify-center p-3 border cursor-pointer 
                    transition-colors duration-300 ${
                      attending === "no"
                        ? "border-lumeritz-gold text-lumeritz-gold"
                        : "border-lumeritz-gold/20 text-lumeritz-pearl/50 hover:border-lumeritz-gold/50"
                    }`}
              >
                <input
                  type="radio"
                  name="attending"
                  value="no"
                  className="hidden"
                  checked={attending === "no"}
                  onChange={() => setAttending("no")}
                />
                <span className="font-sans text-xs tracking-widest uppercase">
                  No podré asistir
                </span>
              </label>
            </div>
          </div>
          {attending === "yes" && (
            <div className="flex flex-col gap-10 animate-fade-in-up">
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-end mb-2">
                  <p
                    className="text-lumeritz-pearl/50 font-sans text-xs uppercase 
                    tracking-widest"
                  >
                    Tu invitación es para 4 personas, por favor confirma si
                    asistirás
                  </p>
                  <span className="text-lumeritz-gold font-sans text-[10px] tracking-widest uppercase">
                    Máx. 4
                  </span>
                </div>

                <div className="flex gap-4">
                  {[1, 2, 3, 4].map((num) => (
                    <label
                      key={num}
                      className={`flex-1 flex items-center justify-center p-3 border 
                        cursor-pointer transition-all duration-300 ${
                          guestCount === num
                            ? "border-lumeritz-gold bg-lumeritz-gold/10 text-lumeritz-gold"
                            : "border-lumeritz-gold/20 text-lumeritz-pearl/50 hover:border-lumeritz-gold/50"
                        }`}
                    >
                      <input
                        type="radio"
                        name="guestCount"
                        value={num}
                        className="hidden"
                        checked={guestCount === num}
                        onChange={() => setGuestCount(num)}
                      />
                      <span className="font-sans text-sm">{num}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 w-full bg-lumeritz-gold text-lumeritz-emerald font-sans text-xs 
            md:text-sm uppercase tracking-[0.2em] py-4 hover:bg-lumeritz-pearl transition-colors 
            duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center 
            items-center h-14 hover:cursor-pointer"
          >
            {status === "loading" ? (
              <span className="animate-pulse">Enviando...</span>
            ) : (
              "Confirmar"
            )}
          </button>
        </form>
      )}
    </section>
  );
};

export default RSVP;
