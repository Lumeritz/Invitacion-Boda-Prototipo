import { Camera, CheckCircle, Upload } from "lucide-react";
import { useState, type ChangeEvent } from "react";

const SelfieStation = () => {
  const [uploaded, setUploaded] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploaded(true);
    }
  };

  return (
    <section
      className="w-full py-24 md:py-32 bg-lumeritz-pearl flex flex-col items-center 
      justify-center px-6 text-center"
    >
      <div className="mb-12 text-lumeritz-emerald animate-float">
        <Camera size={48} strokeWidth={1} />
      </div>

      <h2 className="font-serif text-4xl md:text-5xl text-lumeritz-emerald mb-6">
        Selfie Station
      </h2>

      <p
        className="font-sans text-sm md:text-base text-lumeritz-emerald/70 max-w-lg 
        leading-relaxed mb-12"
      >
        ¡Queremos ver la boda a través de tus ojos! Sube tus fotos favoritas del
        evento y compártelas con nosotros en tiempo real.
      </p>

      {uploaded ? (
        <div className="flex flex-col items-center animate-fade-in-up text-lumeritz-gold">
          <CheckCircle size={48} className="mb-4" />
          <p className="font-serif text-xl italic">¡Foto subida con éxito!</p>
          <button
            onClick={() => setUploaded(false)}
            className="mt-6 text-xs uppercase tracking-widest underline 
            decoration-lumeritz-gold underline-offset-4 hover:cursor-pointer"
          >
            Subir otra
          </button>
        </div>
      ) : (
        <label
          className="cursor-pointer group flex flex-col items-center border border-dashed 
          border-lumeritz-gold/50 p-12 w-full max-w-sm hover:bg-lumeritz-sage transition-colors 
          duration-300"
        >
          <Upload className="text-lumeritz-gold mb-4 group-hover:scale-110 transition-transform" />
          <span className="font-sans text-xs uppercase tracking-widest text-lumeritz-emerald">
            Seleccionar archivo
          </span>
          <input
            type="file"
            className="hidden"
            onChange={handleFileChange}
            accept="image/*"
          />
        </label>
      )}
    </section>
  );
};

export default SelfieStation;
