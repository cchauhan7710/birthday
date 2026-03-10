import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Volume2, VolumeX, Camera, Star, Sparkles, ChevronDown, ChevronLeft, ChevronRight, DoorOpen as DoorIcon } from 'lucide-react';
import Flowers from './Flowers';
import Cracker from './Cracker';

// --- Components ---

const FloatingElement = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
  >
    {children}
  </motion.div>
);

const RisingBalloon = ({ color, left = 0, delay = 0, isHeart = false, fast = false }: { color: string, left: number, delay?: number, isHeart?: boolean, fast?: boolean, key?: React.Key }) => {
  const durationRef = useRef(fast ? (15 + Math.random() * 8) : (40 + Math.random() * 25));
  const xDurationRef = useRef(fast ? 6 + Math.random() * 4 : 12 + Math.random() * 8);
  const scaleRef = useRef(0.8 + Math.random() * 1.2);
  
  return (
    <motion.div
      initial={{ y: '105vh', opacity: 0 }}
      animate={{ 
        y: '-15vh',
        x: [0, 15, -15, 0],
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        y: {
          duration: durationRef.current,
          repeat: Infinity,
          delay,
          ease: "linear"
        },
        x: {
          duration: xDurationRef.current,
          repeat: Infinity,
          ease: "easeInOut"
        },
        opacity: {
          duration: durationRef.current,
          repeat: Infinity,
          delay,
          ease: "linear"
        }
      }}
      className="absolute pointer-events-none z-0"
      style={{ left: `${left}%` }}
    >
      <div style={{ transform: `scale(${scaleRef.current})`, transformOrigin: 'bottom center' }}>
        {isHeart ? (
          <div className="relative flex flex-col items-center">
            <Heart className={`${color} w-12 h-12 fill-current drop-shadow-xl`} />
            <div className="w-[1px] h-10 bg-stone-400/40 -mt-1" />
          </div>
        ) : (
          <div className={`w-12 h-16 rounded-full ${color} relative shadow-lg`}>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-4 bg-white/30 rounded-full" />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[1px] h-10 bg-stone-400/40" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Rose = ({ delay = 0 }: { delay?: number }) => (
  <FloatingElement delay={delay}>
    <div className="text-red-500">
      <Sparkles className="w-8 h-8" />
    </div>
  </FloatingElement>
);

const FallingPetal = ({ delay = 0, left = 0, fast = false }: { delay?: number, left: number, fast?: boolean, key?: React.Key }) => {
  const duration = fast ? (6 + Math.random() * 4) : (20 + Math.random() * 15);
  
  return (
    <motion.div
      initial={{ y: '-10vh', opacity: 0 }}
      animate={{ 
        y: '105vh',
        x: [0, 25, -25, 0],
        rotate: [0, 45, 90, 180, 360],
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        y: {
          duration: duration,
          repeat: Infinity,
          delay,
          ease: "linear"
        },
        x: {
          duration: fast ? 4 + Math.random() * 2 : 8 + Math.random() * 4,
          repeat: Infinity,
          ease: "easeInOut"
        },
        rotate: {
          duration: fast ? 5 + Math.random() * 5 : 15 + Math.random() * 10,
          repeat: Infinity,
          ease: "linear"
        },
        opacity: {
          duration: duration,
          repeat: Infinity,
          delay,
          ease: "linear"
        }
      }}
      className="absolute top-0 pointer-events-none z-0"
      style={{ left: `${left}%` }}
    >
      <div 
        className="w-4 h-6 bg-red-500 rounded-full opacity-60"
        style={{ 
          borderRadius: '50% 0 50% 50%',
          transform: `scale(${0.5 + Math.random()})`
        }}
      />
    </motion.div>
  );
};

const Confetti = ({ delay = 0, left = 0 }: { delay?: number, left: number, key?: React.Key }) => {
  const colors = ['bg-gold', 'bg-red-500', 'bg-pink-400', 'bg-white', 'bg-yellow-400'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const size = Math.random() * 8 + 4;
  const isCircle = Math.random() > 0.5;

  return (
    <motion.div
      initial={{ y: '-10vh', opacity: 0 }}
      animate={{ 
        y: '105vh',
        x: [0, 20, -20, 0],
        rotate: [0, 90, 180, 270, 360],
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        y: {
          duration: 5 + Math.random() * 5,
          repeat: Infinity,
          delay,
          ease: "linear"
        },
        x: {
          duration: 3 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut"
        },
        rotate: {
          duration: 5 + Math.random() * 5,
          repeat: Infinity,
          ease: "linear"
        },
        opacity: {
          duration: 5 + Math.random() * 5,
          repeat: Infinity,
          delay,
          ease: "linear"
        }
      }}
      className="absolute top-0 pointer-events-none z-0"
      style={{ left: `${left}%` }}
    >
      <div 
        className={`${color} ${isCircle ? 'rounded-full' : 'rounded-sm'} opacity-80`}
        style={{ 
          width: `${size}px`,
          height: `${size}px`,
        }}
      />
    </motion.div>
  );
};

const GlitterStar = ({ delay = 0, left = 0, top = 0 }: { delay?: number, left: number, top: number, key?: React.Key }) => (
  <motion.div
    initial={{ scale: 0, opacity: 0, rotate: 0 }}
    animate={{ 
      scale: [0, 1.2, 0],
      opacity: [0, 1, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration: 1.5,
      delay,
      ease: "easeInOut",
    }}
    className="absolute pointer-events-none z-[60]"
    style={{ left: `${left}%`, top: `${top}%` }}
  >
    <Sparkles className="w-6 h-6 text-gold fill-gold shadow-[0_0_20px_rgba(212,175,55,0.8)]" />
  </motion.div>
);

// --- Photo Card with Hover Audio ---

const PhotoCard = ({ photo, idx }: { photo: { id: number; title: string; src: string; audio: string; audioLabel: string; contain?: boolean }, idx: number }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleMouseEnter = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      key={photo.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      viewport={{ once: true }}
      className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <audio ref={audioRef} preload="auto">
        <source src={photo.audio} type="audio/mpeg" />
      </audio>

      <img
        src={photo.src}
        alt={photo.title}
        className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
          photo.contain ? 'object-contain bg-stone-100' : 'object-cover'
        }`}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
        <p className="text-white font-serif italic text-2xl mb-2">{photo.title}</p>
        <div className="flex items-center gap-2 mt-1">
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-2 h-2 rounded-full bg-red-400" />
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-2 h-2 rounded-full bg-red-400" />
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-2 h-2 rounded-full bg-red-400" />
          <span className="text-stone-300 text-xs font-serif ml-1">🎵 {photo.audioLabel}</span>
        </div>
      </div>
    </motion.div>
  );
};

// --- Background Video Slider Component ---

const slides = [
  {
    src: "/Natural_Wind_Effect_Added_to_Video.mp4",
    title: "Hey Sahibpreet,",
    heading: "Today is something\nspecial naaa...",
    subheading: "Do you know aaj kya hai?",
    highlight: "Arey… itna bhi nahi pata aapko? 😄",
    description: "hmmmmm i Know\nA special day for a special person.\nThen click the button something is waiting for you"
  },
  
  {
    src: "/211390_medium.mp4",
    title: "Shine Bright,",
    heading: "Like the star\nyou are.",
    subheading: "Keep glowing",
    highlight: "You light up our lives ✨",
    description: "The world is better with you in it."
  },
  {
    src: "/212453_medium.mp4",
    title: "A New Journey,",
    heading: "Starts right\nnow.",
    subheading: "Are you excited?",
    highlight: "Adventure awaits 🎈",
    description: "Great things are waiting for you."
  },
  {
    src: "/249475_small.mp4",
    title: "Stay Awesome,",
    heading: "You're truly\nunique.",
    subheading: "Never change",
    highlight: "One in a million 💎",
    description: "We all love you just the way you are."
  },
  {
    src: "/326677_medium.mp4",
    title: "Beautiful Soul,",
    heading: "Inside and\nOut.",
    subheading: "Pure heart",
    highlight: "Your kindness is magic 🌸",
    description: "Always spreading love wherever you go."
  },
  {
    src: "/333600_medium.mp4",
    title: "Dream Big,",
    heading: "The sky is\nthe limit.",
    subheading: "Reach for the stars",
    highlight: "Believe in yourself 🦋",
    description: "You can achieve anything you set your mind to."
  },
  {
    src: "/91562-629172467_medium.mp4",
    title: "Let's Celebrate,",
    heading: "This wonderful\noccasion.",
    subheading: "Party time",
    highlight: "It's your special day 🎂",
    description: "Let's make this day unforgettable!"
  },
  {
    src: "/12060-234530446_medium.mp4",
    title: "New Chapter,",
    heading: "A highly anticipated\nday...",
    subheading: "Are you ready?",
    highlight: "Time flies so fast 🕊️",
    description: "Let's celebrate the amazing person you are."
  },
  {
    src: "/156116-811878064_medium.mp4",
    title: "Sweet Memories,",
    heading: "Unforgettable\ntimes...",
    subheading: "Looking back",
    highlight: "Every moment is a treasure ✨",
    description: "So many beautiful memories created together."
  },
  {
    src: "/170595-843561804_medium.mp4",
    title: "Your Smile,",
    heading: "Lights up the\nwhole room.",
    subheading: "Keep smiling always",
    highlight: "It's your superpower 💫",
    description: "Your happiness is what matters the most."
  },
  
];

const VideoSlider = ({ onStart }: { onStart: () => void }) => {
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const currentIndex = ((page % slides.length) + slides.length) % slides.length;
  const currentSlide = slides[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000); 
    return () => clearInterval(timer);
  }, [page]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 1,
      scale: 1.05
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 1,
      scale: 0.95
    })
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-black z-0 overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "tween", ease: [0.4, 0, 0.2, 1], duration: 1.0 },
            opacity: { duration: 1.0 },
            scale: { type: "tween", ease: [0.4, 0, 0.2, 1], duration: 1.0 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = Math.abs(offset.x) * velocity.x;
            if (swipe < -5000) {
              paginate(1);
            } else if (swipe > 5000) {
              paginate(-1);
            }
          }}
          className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
        >
          <video
            src={currentSlide.src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay for text readability at the bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/80 z-10 pointer-events-none" />

          {/* Slide Text Content */}
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 z-20 flex flex-col md:flex-row md:items-end justify-between gap-8 h-full">
            <div className="flex-1 flex flex-col justify-end h-full">
              <h2 className="font-serif italic text-2xl md:text-4xl text-stone-300 mb-2 drop-shadow-md">
                {currentSlide.title}
              </h2>
              <h1 className="font-display text-4xl md:text-7xl lg:text-8xl mb-6 tracking-tighter text-white drop-shadow-lg leading-tight whitespace-pre-line">
                {currentSlide.heading}
              </h1>
              
              <div className="flex flex-col gap-4 mb-4 md:mb-0">
                <h2 className="font-serif italic text-2xl md:text-3xl text-gold drop-shadow-md">
                  {currentSlide.subheading}
                </h2>
                <div className="font-serif text-lg md:text-xl text-stone-300 max-w-lg italic drop-shadow leading-relaxed whitespace-pre-line">
                  <span className="block text-xl md:text-2xl text-stone-200 mb-2">{currentSlide.highlight}</span>
                  {currentSlide.description}
                </div>
              </div>
            </div>

            <div className="shrink-0 pb-4 md:pb-0 h-full flex items-end">
              <button
                onClick={onStart}
                className="px-10 py-5 bg-transparent border border-gold/50 text-gold font-serif rounded-full text-lg hover:bg-gold hover:text-black transition-all uppercase tracking-widest backdrop-blur-sm pointer-events-auto shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              >
                Enter Your World
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between px-4 md:px-8 pointer-events-none">
        <button onClick={() => paginate(-1)} className="pointer-events-auto p-3 rounded-full bg-black/20 text-white/70 hover:bg-black/40 hover:text-white transition backdrop-blur-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
        </button>
        <button onClick={() => paginate(1)} className="pointer-events-auto p-3 rounded-full bg-black/20 text-white/70 hover:bg-black/40 hover:text-white transition backdrop-blur-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
        </button>
      </div>
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 flex gap-2 sm:gap-3 pointer-events-none flex-wrap justify-center px-4 w-full">
        {slides.map((_, idx) => (
          <div 
            key={idx} 
            onClick={() => setPage([idx, idx > currentIndex ? 1 : -1])}
            className={`cursor-pointer pointer-events-auto transition-all duration-500 shadow-[0_2px_4px_rgba(0,0,0,0.8)] ${idx === currentIndex ? 'bg-gold w-8 h-2' : 'bg-white/60 hover:bg-white/90 w-2 h-2 rounded-full'}`}
            style={{ borderRadius: '9999px' }}
          />
        ))}
      </div>
    </div>
  );
};

// --- Walking Stage Component ---

const WalkingStage = ({ onComplete }: { onComplete: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <motion.div
      key="walking"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 w-full h-screen bg-black z-10 flex flex-col items-center justify-center"
    >
      {/* Fullscreen video */}
      <video
        ref={videoRef}
        src="/entery video.mp4"
        autoPlay
        playsInline
        loop
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Enter button */}
      <motion.div
        className="relative z-20 flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.button
          onClick={onComplete}
          animate={{ boxShadow: ['0 0 20px rgba(212,175,55,0.3)', '0 0 50px rgba(212,175,55,0.7)', '0 0 20px rgba(212,175,55,0.3)'] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="px-12 py-5 rounded-full font-serif text-lg uppercase tracking-[0.3em] text-black transition-transform hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #D4AF37, #f0d060, #D4AF37)',
          }}
        >
          Enter ✨
        </motion.button>
        <p className="font-serif italic text-white/60 text-sm">Click to continue</p>
      </motion.div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [stage, setStage] = useState<'WELCOME' | 'WALKING' | 'CELEBRATION'>('WELCOME');
  const [isMuted, setIsMuted] = useState(true);

  const handleStart = () => {
    setStage('WALKING');
    setIsMuted(false);
  };


  return (
    <div className="min-h-screen bg-black selection:bg-gold selection:text-black">
      {/* Background Music (Simulated with UI for now as we can't play real audio easily without user interaction) */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 rounded-full glass-panel hover:bg-white/20 transition-colors"
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {stage === 'WELCOME' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen w-full relative overflow-hidden"
          >
             <VideoSlider onStart={handleStart} />
          </motion.div>
        )}

        {stage === 'WALKING' && <WalkingStage onComplete={() => setStage('CELEBRATION')} />}

        {stage === 'CELEBRATION' && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen bg-stone-50 text-stone-900"
          >
            {/* Hero Section */}
            <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
              {/* Falling Petals Layer */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {[...Array(35)].map((_, i) => (
                  <FallingPetal 
                    key={`petal-${i}`} 
                    delay={Math.random() * 10} 
                    left={Math.random() * 100} 
                    fast={i % 2 === 0}
                  />
                ))}
              </div>

              {/* Rising Balloons Layer */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {[...Array(50)].map((_, i) => (
                  <RisingBalloon 
                    key={`rising-heart-${i}`} 
                    color={i % 3 === 0 ? 'text-red-400' : i % 3 === 1 ? 'text-pink-400' : 'text-rose-300'} 
                    left={Math.random() * 100} 
                    delay={Math.random() * 20} 
                    isHeart={true}
                    fast={i % 2 === 0}
                  />
                ))}
              </div>

              {/* Confetti Layer */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {[...Array(80)].map((_, i) => (
                  <Confetti 
                    key={`confetti-${i}`} 
                    delay={Math.random() * 5} 
                    left={Math.random() * 100} 
                  />
                ))}
              </div>

              <div className="absolute inset-0 pointer-events-none">
                {/* Random Background Elements */}
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="absolute" style={{ 
                    left: `${Math.random() * 100}%`, 
                    top: `${Math.random() * 100}%` 
                  }}>
                    {i % 2 === 0 ? <Heart className="text-pink-300 w-8 h-8" fill="currentColor" /> : 
                     <Rose delay={i * 0.3} />}
                  </div>
                ))}

                {/* Heart Shape Arrangement of Balloons */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center">
                  {[...Array(16)].map((_, i) => {
                    const t = (i / 16) * Math.PI * 2;
                    const x = 16 * Math.pow(Math.sin(t), 3);
                    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
                    const scale = 15; // Size of the heart
                    return (
                      <motion.div 
                        key={`heart-balloon-${i}`} 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.6 }}
                        transition={{ delay: 1 + i * 0.05, type: 'spring' }}
                        className="absolute"
                        style={{ 
                          transform: `translate(${x * scale}px, ${y * scale}px)`,
                        }}
                      >
                        <FloatingElement delay={i * 0.1}>
                          <div className="relative flex flex-col items-center">
                            <Heart className={`${i % 2 === 0 ? "text-red-400" : "text-pink-400"} w-12 h-12 fill-current drop-shadow-xl`} />
                            <div className="w-[1px] h-10 bg-stone-400/40 -mt-1" />
                          </div>
                        </FloatingElement>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                initial={{ scale: 0.5, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ 
                  delay: 0.5, 
                  duration: 1.2, 
                  type: "spring",
                  bounce: 0.4 
                }}
                className="text-center z-10"
              >
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="font-serif italic text-3xl text-red-500 mb-4"
                >
                  Happy Birthday
                </motion.h2>
                <motion.h1 
                  initial={{ letterSpacing: "1em", opacity: 0 }}
                  animate={{ letterSpacing: "-0.05em", opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="font-display text-7xl md:text-9xl mb-6 tracking-tighter text-stone-900"
                >
                  Sahibpreet
                </motion.h1>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="flex justify-center gap-4 mb-12"
                >
                  <Heart className="text-red-500 fill-red-500" />
                  <Heart className="text-red-400 fill-red-400" />
                  <Heart className="text-red-500 fill-red-500" />
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.2 }}
                  className="font-serif text-xl max-w-xl mx-auto text-stone-600 leading-relaxed"
                >
                  May your day be as beautiful, radiant, and wonderful as you are. 
                  Here's to another year of magic and joy.
                </motion.p>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 flex flex-col items-center gap-2"
              >
                <span className="text-stone-400 uppercase text-xs tracking-widest">Scroll for Memories</span>
                <ChevronDown className="text-stone-400" />
              </motion.div>
            </section>

            {/* Flowers React Element */}
            <Flowers />

            {/* Photo Gallery with hover-to-play audio */}
            <section className="py-24 px-6 max-w-6xl mx-auto">
              <div className="flex items-center gap-4 mb-4">
                <Camera className="text-red-500" />
                <h3 className="font-display text-4xl">Captured Moments</h3>
              </div>
              <p className="font-serif italic text-stone-400 text-sm mb-12 flex items-center gap-2">
                <Volume2 className="w-4 h-4" /> Hover over a photo to play its audio
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {([
                  {
                    id: 1,
                    title: "Iconic ✨",
                    src: "/sahibpreet_photo1.jpg",
                    audio: "/audio/ytmp3free.cc_singham-title-song-act-by-junior-paradise-kids-kids-stage-act-performance-subhasheduhub-youtubemp3free.org.mp3",
                    audioLabel: "Singham 🦁",
                  },
                  {
                    id: 2,
                    title: "Sunkissed 🌅",
                    src: "/sahibpreet_photo2.png",
                    audio: "/audio/ytmp3free.cc_tag-your-bestfriend-tukur-tukur-song-whatsapp-status-aesthetic-funny-shorts-youtubemp3free.org.mp3",
                    audioLabel: "Tukur Tukur 😄",
                  },
                  {
                    id: 3,
                    title: "oh hoo ajj to sahib ka birthday hai yehhhh 🎉",
                    src: "/sahibpreet_photo3.png",
                    audio: "/audio/three.mp3",
                    audioLabel: "Special Message 💌",
                    contain: true,
                  },
                ] as { id: number; title: string; src: string; audio: string; audioLabel: string; contain?: boolean }[]).map((photo, idx) => (
                  <PhotoCard key={photo.id} photo={photo} idx={idx} />
                ))}
              </div>

              {/* Comedy Video */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                viewport={{ once: true }}
                className="mt-16 flex flex-col items-center gap-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="text-red-400 w-5 h-5" />
                  <p className="font-serif italic text-stone-500 text-lg">A little comedy for you 😄</p>
                  <Sparkles className="text-red-400 w-5 h-5" />
                </div>
                <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
                  <video
                    src="/comedy.mp4"
                    controls
                    playsInline
                    className="w-full h-auto"
                  />
                </div>
              </motion.div>
            </section>

            {/* Final Message */}
            <section className="relative py-32 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f0c1a 0%, #1a0a0f 50%, #0a0f1a 100%)' }}>
              {/* Decorative background blobs */}
              <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, #D4AF37, transparent)' }} />
              <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, #e11d48, transparent)' }} />

              <div className="max-w-3xl mx-auto relative z-10 text-center">

                {/* Title */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                  <div className="flex justify-center items-center gap-3 mb-4">
                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
                    <Star className="w-8 h-8 text-gold animate-pulse" />
                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
                  </div>
                  <h4 className="font-display text-5xl md:text-6xl text-white mb-2 tracking-tight">Once again…</h4>
                  <h4 className="font-display text-5xl md:text-6xl mb-10" style={{ background: 'linear-gradient(90deg, #D4AF37, #ff6b9d, #D4AF37)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200%' }}>
                    Happy Birthday 🎂
                  </h4>
                </motion.div>

                {/* Card 1 — Heartfelt message */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15, duration: 0.7 }}
                  className="relative rounded-3xl p-8 md:p-10 mb-8 text-left overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.2)', backdropFilter: 'blur(12px)' }}
                >
                  <div className="absolute top-4 left-6 text-gold/20 font-serif text-8xl leading-none select-none">"</div>
                  <div className="relative z-10 space-y-4 font-serif text-lg text-stone-300 italic leading-relaxed">
                    <p>Hamesha khush rehna, aise hi haste rehna aur life mein grow karte rehna.</p>
                    <p className="text-stone-400">And never change your kind and helping nature. You always talk with a smile and make everyone around you feel comfortable — and that's something really special about you.</p>
                    <p>Stay healthy, keep that cute smile always on your face, and continue being the amazing and kind person you are.</p>
                  </div>
                  <div className="absolute bottom-4 right-6 text-gold/20 font-serif text-8xl leading-none select-none rotate-180">"</div>
                </motion.div>

                {/* Divider with "or" */}
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.25 }} className="flex items-center gap-4 my-8">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-stone-600 to-transparent" />
                  <span className="font-serif italic text-stone-500 text-sm px-2">— or —</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-stone-600 to-transparent" />
                </motion.div>

                {/* Card 2 — "Bas zindagi mein…" + Audio */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className="rounded-3xl p-8 md:p-10 mb-8 text-left"
                  style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.25)', backdropFilter: 'blur(12px)' }}
                >
                  <p className="font-serif text-lg text-stone-300 italic leading-relaxed mb-6">
                    Bas zindagi mein kuch aisa karna ki ek din hum sab full confidence ke saath proudly bol saken ki—
                  </p>
                  {/* Audio Player */}
                  <div className="flex flex-col items-center gap-3">
                    <p className="font-serif italic text-gold/70 text-sm flex items-center gap-2">
                      <span className="animate-pulse">🎵</span> Play the audio...
                    </p>
                    <audio
                      controls
                      controlsList="nodownload noplaybackrate"
                      className="w-full max-w-sm rounded-[100px] shadow-xl [&::-webkit-media-controls-panel]:bg-stone-800 [&::-webkit-media-controls-play-button]:bg-gold/30 [&::-webkit-media-controls-play-button]:rounded-full [&::-webkit-media-controls-current-time-display]:text-stone-300 [&::-webkit-media-controls-time-remaining-display]:text-stone-300"
                    >
                      <source src="/WhatsApp Audio 2026-03-09 at 11.33.26 PM.mpeg" type="audio/mpeg" />
                    </audio>
                  </div>
                </motion.div>

                {/* Card 3 — Funny / Dekho */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45, duration: 0.7 }}
                  className="rounded-3xl p-8 md:p-10 mb-12 text-left"
                  style={{ background: 'rgba(225,29,72,0.06)', border: '1px solid rgba(225,29,72,0.2)', backdropFilter: 'blur(12px)' }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <Heart className="text-red-400 fill-red-400 w-5 h-5 flex-shrink-0" />
                    <span className="font-serif text-red-300/80 italic text-sm">A little note with respect and care</span>
                  </div>
                  <div className="font-serif text-lg text-stone-300 italic leading-relaxed space-y-4">
                    <p>Dekho,</p>
                    <p>Success itni mile ki log autograph maange… aur jab tum famous ho jao toh humein bhool mat jaana — warna purani photos aur embarrassing stories public ho sakti hain. 😏</p>
                    <p>Hamesha khush raho, healthy raho, aur life mein itna aage badho ki</p>
                    <p className="text-white text-xl font-semibold not-italic flex items-center gap-2">
                      <span>Google bhi tumhe search karke bole —</span>
                    </p>
                    <p className="text-gold text-2xl font-display not-italic">"Did you mean: Future Legend?" ⭐</p>
                  </div>
                </motion.div>

                {/* Signature */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/50" />
                    <Heart className="text-red-400 fill-red-400 w-4 h-4" />
                    <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/50" />
                  </div>
                  <span className="font-serif text-gold tracking-[0.3em] uppercase text-sm">With care, always friendly</span>
                </motion.div>

              </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-black border-t border-stone-800 text-center text-stone-500 text-sm tracking-widest uppercase">
            I don’t like polluting the environment, so I chose eco-friendly fireworks.       </footer>

            {/* Cracker Finale */}
            <Cracker />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
