import React from "react";
import { useCountdown } from "../../utils/useCountdown";

interface CountdownBoxProps {
  value: number;
  label: string;
}

const CountdownBox: React.FC<CountdownBoxProps> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="font-serif text-4xl md:text-5xl font-light tabular-nums">
      {value < 10 ? `0${value}` : value}
    </span>
    <span className="font-sans text-xs uppercase tracking-widest mt-2 opacity-70">
      {label}
    </span>
  </div>
);

const Hero: React.FC = () => {
  const targetDate: number = new Date(2026, 11, 15, 18, 0, 0).getTime();
  const timeLeft = useCountdown(targetDate);

  return (
    <header
      className="relative w-full h-screen overflow-hidden flex flex-col items-center 
      justify-center bg-lumeritz-emerald"
    >
      <div className="absolute inset-0 z-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
          alt="Boda elegante"
          className="object-cover w-full h-full animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-black/40 animate-overlay-shift" />
      </div>

      <div
        className="relative z-10 flex flex-col items-center justify-center w-full px-6 
        text-center text-lumeritz-pearl"
      >
        <p className="font-sans text-sm tracking-[0.3em] uppercase mb-6 animate-fade-in-up">
          Nuestra Boda
        </p>

        <h1 className="font-serif text-6xl md:text-8xl font-light mb-4 animate-cinematic-rise">
          Valeria{" "}
          <span className="text-4xl md:text-6xl mx-2 text-lumeritz-gold italic">
            &amp;
          </span>{" "}
          Mateo
        </h1>

        <p
          className="font-sans text-lg md:text-xl font-light tracking-widest mt-4 
          animate-fade-in-up-strong"
        >
          15 · DICIEMBRE · 2026
        </p>

        <div className="w-px h-16 bg-lumeritz-gold/60 my-8 animate-grow-line" />

        <div className="flex gap-6 md:gap-12 animate-fade-in-soft">
          <CountdownBox value={timeLeft.days} label="Días" />
          <CountdownBox value={timeLeft.hours} label="Hrs" />
          <CountdownBox value={timeLeft.minutes} label="Min" />
          <CountdownBox value={timeLeft.seconds} label="Seg" />
        </div>
      </div>
    </header>
  );
};

export default Hero;
