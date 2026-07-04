import { X } from "lucide-react";
import { useState } from "react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const photos = [
    {
      url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
      className: "col-span-1 md:col-span-6",
    },
    {
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      className: "col-span-1 md:col-span-6",
    },

    {
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
      className: "col-span-1 md:col-span-5",
    },
    {
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
      className: "col-span-1 md:col-span-5",
    },
    {
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
      className: "col-span-1 md:col-span-2",
    },

    {
      url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
      className: "col-span-1 md:col-span-7",
    },
    {
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
      className: "col-span-1 md:col-span-5",
    },
    {
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
      className: "col-span-1 md:col-span-3",
    },
    {
      url: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80",
      className: "col-span-1 md:col-span-5",
    },
    {
      url: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=900&q=80",
      className: "col-span-1 md:col-span-4",
    },
  ];

  return (
    <section className="w-full py-24 md:py-32 bg-lumeritz-pearl flex flex-col items-center px-6">
      <div className="mb-16 text-center">
        <h2
          className="font-serif text-4xl md:text-6xl text-lumeritz-gold mb-4 italic 
          animate-fade-in-up"
        >
          Nuestros Recuerdos
        </h2>
      </div>

      <div
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 
        animate-fade-in-soft"
      >
        {photos.map((photo, index) => (
          <div
            key={index}
            onClick={() => setSelectedImage(photo.url)}
            className={`relative overflow-hidden group cursor-pointer h-64 md:h-75 ${photo.className}`}
          >
            <div
              className="absolute inset-0 bg-lumeritz-emerald/20 z-10 opacity-0 
              group-hover:opacity-100 transition-opacity duration-500 flex items-center 
              justify-center"
            >
              <span
                className="text-white font-sans text-xs tracking-widest uppercase border 
                border-white px-4 py-2 opacity-0 group-hover:opacity-100 transform 
                translate-y-4 group-hover:translate-y-0 transition-all duration-500"
              >
                Ampliar
              </span>
            </div>

            <img
              src={photo.url}
              alt={`Recuerdo ${index + 1}`}
              className="w-full h-full object-cover transform group-hover:scale-105 
              transition-transform duration-700 ease-out"
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 
          md:p-12 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          {/* Botón de cerrar */}
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors 
            p-2 z-50 hover:cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} strokeWidth={1.5} />
          </button>

          <img
            src={selectedImage}
            alt="Imagen ampliada"
            className="max-w-full max-h-[90vh] object-contain shadow-2xl animate-fade-in-up"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
