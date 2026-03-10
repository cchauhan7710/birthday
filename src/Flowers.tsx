import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionTemplate } from 'motion/react';

const FLOWER_DATA = [
  {
    id: 'snapping',
    titleHtml: <><strong>Happy</strong> <em>Birthday!</em></>,
    img: "https://assets.codepen.io/197359/flower-white.png",
    textHtml: (
      <>
        <p>Wishing you the most magical and beautiful day, surrounded by the people who love you most.</p>
        <p>May this year bring you endless joy and unforgettable memories.</p>
      </>
    )
  },
  {
    id: 'scrolling',
    titleHtml: <><strong>Stay</strong> <em>Radiant</em></>,
    img: "https://assets.codepen.io/197359/flower-yellow.png",
    textHtml: (
      <>
        <p>Your smile lights up every room you walk into. Keep shining as bright as these flowers.</p>
        <p>You deserve all the happiness in the world today and always.</p>
      </>
    )
  },
  {
    id: 'layout',
    titleHtml: <><strong>Embrace</strong> <em>the Journey</em></>,
    img: "https://assets.codepen.io/197359/flower-blue.png",
    textHtml: (
      <>
        <p>Another year older, another year wiser, and a million times more amazing.</p>
        <p>May all your dreams continue to blossom, just like you.</p>
      </>
    )
  },
  {
    id: 'transition',
    titleHtml: <><strong>Love</strong> <em>and Laughter</em></>,
    img: "https://assets.codepen.io/197359/flower-red.png",
    textHtml: (
      <>
        <p>Here's to late night conversations, endless joy, and a heart full of love.</p>
        <p>Sending you the warmest and biggest birthday hug!</p>
      </>
    )
  },
  {
    id: 'caveats',
    titleHtml: <><strong>Forever</strong> <em>Special</em></>,
    img: "https://assets.codepen.io/197359/flower-purple.png",
    textHtml: (
      <>
        <p>You are a true gift to everyone who knows you.</p>
        <p>Have the most wonderful birthday celebration ever, Sahibpreet!</p>
      </>
    )
  }
];

const FlowerContent = ({ item, scrollYProgress, index, total, effect }: any) => {
  const start = (index - 0.5) / (total - 1);
  const center = index / (total - 1);
  const end = (index + 0.5) / (total - 1);

  const opacity = useTransform(scrollYProgress, [start, center, end], [0, 1, 0]);
  
  // Blink Effect
  const blur = useTransform(scrollYProgress, [start, center, end], [8, 0, 8]);
  const contrast = useTransform(scrollYProgress, [start, center, end], [4, 1, 4]);
  const blinkFilter = useMotionTemplate`blur(${blur}px) contrast(${contrast})`;
  
  // Horizontal Scroll Effect
  const xOffset = useTransform(scrollYProgress, [start, center, end], ["100%", "0%", "-100%"]);
  
  // Backwards Scroll Effect
  const yOffset = useTransform(scrollYProgress, [start, center, end], ["-100%", "0%", "100%"]);
  
  // Zoom Scroll Effect
  const zoomScale = useTransform(scrollYProgress, [start, center, end], [0, 1, 1.5]);
  const zoomBlur = useTransform(scrollYProgress, [start, center, end], [80, 0, 48]);
  const zoomFilter = useMotionTemplate`blur(${zoomBlur}px)`;

  const getStyle = () => {
    switch (effect) {
      case 'horizontal-scroll':
        return { x: xOffset, opacity };
      case 'backwards-scroll':
        return { y: yOffset, opacity };
      case 'zoom-scroll':
        return { scale: zoomScale, filter: zoomFilter, opacity };
      case 'blink':
      default:
        return { opacity, filter: blinkFilter };
    }
  };

  return (
    <motion.div 
      style={{ 
        ...getStyle(),
        pointerEvents: "none"
      }}
      className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center w-full h-full text-white"
    >
      <div className="flex flex-col items-center max-w-4xl mx-auto w-full">
        <h2 className="text-3xl md:text-5xl font-serif mb-12 [&>strong]:text-pink-400 [&>em]:italic tracking-wide drop-shadow-md">
          {item.titleHtml}
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-end w-full max-w-7xl mx-auto">
          {/* Absolutely position the flower to the left side of the viewport so it's clearly attached there */}
          <div className="absolute left-0 md:left-[5%] flex-shrink-0 z-10">
            <img src={item.img} alt="" className="w-auto h-auto min-h-[50vh] max-h-[85vh] object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]" />
          </div>
          
          <div className="text-left space-y-4 font-sans text-lg md:text-xl text-stone-200 leading-relaxed font-light w-full md:w-1/2 md:pl-12 max-w-2xl z-20 bg-black/40 md:bg-transparent p-6 md:p-0 rounded-xl">
            {item.textHtml}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Flowers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [effect, setEffect] = useState('blink');
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative bg-black" style={{ height: `${FLOWER_DATA.length * 100}vh` }}>
      {/* Settings Panel */}
      <div className="sticky top-8 z-50 flex justify-center w-full mx-auto pt-8 pointer-events-auto">
        {/* <div className="flex flex-wrap justify-center gap-2 md:gap-4 bg-stone-900/80 p-2 md:p-3 rounded-full backdrop-blur-md border border-stone-800 shadow-2xl pointer-events-auto">
          {['blink', 'horizontal-scroll', 'backwards-scroll', 'zoom-scroll'].map(e => (
            <button
              key={e}
              onClick={() => setEffect(e)}
              className={`px-3 py-2 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm uppercase tracking-widest transition-all duration-300 ${
                effect === e ? 'bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'text-stone-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {e.replace('-', ' ')}
            </button>
          ))}
        </div> */}
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center -mt-[120px]">
        {FLOWER_DATA.map((item, i) => (
          <FlowerContent 
            key={item.id} 
            item={item} 
            index={i} 
            total={FLOWER_DATA.length} 
            scrollYProgress={scrollYProgress}
            effect={effect}
          />
        ))}

        {/* Navigation Indicator Dots */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-40">
          {FLOWER_DATA.map((_, i) => (
            <motion.div 
              key={i}
              className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: useTransform(
                  scrollYProgress,
                  [
                    (i - 0.5) / (FLOWER_DATA.length - 1),
                    i / (FLOWER_DATA.length - 1),
                    (i + 0.5) / (FLOWER_DATA.length - 1)
                  ],
                  ["#333", "#FFF", "#333"]
                )
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
