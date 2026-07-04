import { Pause, Play } from "lucide-react";
import { useState, useRef } from "react";
import music from "../../assets/Christina Perri - A Thousand Years [Official Music Video] - (320 Kbps).mp3";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  return (
    <>
      <audio ref={audioRef} loop>
        <source src={music} type="audio/mpeg" />
      </audio>

      <button
        onClick={togglePlay}
        className="fixed bottom-6 right-6 z-50 p-4 bg-lumeritz-gold text-lumeritz-pearl 
        rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
      </button>
    </>
  );
};

export default MusicPlayer;
