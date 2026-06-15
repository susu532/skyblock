import React from 'react';

export function SummerLabTitleUI() {
  return (
    <div className="absolute top-[2%] left-1/2 -translate-x-1/2 pointer-events-none z-10 w-full flex flex-col justify-center items-center safe-pl safe-pr origin-top [@media(orientation:landscape)_and_(max-height:500px)]:scale-[0.6] [@media(orientation:landscape)_and_(max-height:500px)]:-mt-2">
      <h1
        className="font-black text-center uppercase flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap whitespace-nowrap"
        style={{
          fontFamily: "'Pixelify Sans', sans-serif",
          fontSize: "clamp(1.5rem, 5vw, 3rem)",
          margin: 0,
        }}
      >
        <span 
          style={{ 
            color: "#67E8F9", // Cyan theme for Skyblock
            textShadow: "1.5px 1.5px 0px #164E63, 2px 2px 4px rgba(0,0,0,0.8)",
            letterSpacing: "0.08em",
            fontWeight: "bold",
            fontSize: "0.55em",
          }}
        >
          starplex.io
        </span>
        <span 
          style={{ 
            color: "#38BDF8",
            textShadow: "1.5px 1.5px 0px #0284C7, 2px 2px 4px rgba(0,0,0,0.8)",
            fontWeight: "bold",
            fontSize: "0.55em",
          }}
        >
          -
        </span>
        <span style={{ letterSpacing: "0.12em" }}>
          <span
            style={{
              color: "#A3E635",
              WebkitTextStroke: "1px rgba(20,50,0,0.8)",
              filter: "drop-shadow(1px 1px 0px #3F6212) drop-shadow(1px 2px 0px #14532D) drop-shadow(3px 4px 8px rgba(0,0,0,0.6))",
            }}
          >
            Skyblock
          </span>
        </span>
      </h1>
      
      <div
        className="mt-1.5 sm:mt-2.5 font-semibold uppercase tracking-wider text-[10px] sm:text-xs md:text-sm flex items-center justify-center gap-1 sm:gap-2 flex-wrap"
        style={{
           color: '#E2E8F0',
           textShadow: '0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.9)',
           fontFamily: "Inter, system-ui, -apple-system, sans-serif"
        }}
      >
        
      </div>
    </div>
  );
}

