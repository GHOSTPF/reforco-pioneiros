import { motion } from 'framer-motion';

// ── SVGs desenhados à mão (estilo doodle) ───────────────────────────────
export function PencilSVG({ size=60, color='#FF9A4D' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <g transform="rotate(-25 30 30)">
        <rect x="20" y="8" width="20" height="38" rx="3" fill={color}/>
        <path d="M20 46 L30 58 L40 46 Z" fill="#F2A65A"/>
        <rect x="20" y="8" width="20" height="8" rx="2" fill="#E8E8E8"/>
        <rect x="20" y="14" width="20" height="3" fill="#3A3A3A"/>
        <path d="M27 52 L30 58 L33 52 Z" fill="#3A3A3A"/>
      </g>
    </svg>
  );
}

export function BookSVG({ size=60, color='#7FB8D9' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <path d="M10 14 C10 11 12 9 16 9 L28 9 L28 48 L16 48 C12 48 10 46 10 43 Z" fill={color}/>
      <path d="M50 14 C50 11 48 9 44 9 L32 9 L32 48 L44 48 C48 48 50 46 50 43 Z" fill="#9CCBE4"/>
      <line x1="30" y1="9" x2="30" y2="48" stroke="#fff" strokeWidth="1.5"/>
      <line x1="15" y1="18" x2="24" y2="18" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="15" y1="24" x2="24" y2="24" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="36" y1="18" x2="45" y2="18" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="36" y1="24" x2="45" y2="24" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function StarSVG({ size=40, color='#F5D26B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M20 2 L24 15 L38 15 L27 23 L31 36 L20 28 L9 36 L13 23 L2 15 L16 15 Z" fill={color}/>
    </svg>
  );
}

export function RulerSVG({ size=60, color='#8FC9A0' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <g transform="rotate(15 30 30)">
        <rect x="6" y="24" width="48" height="12" rx="2" fill={color}/>
        {[14,21,28,35,42,49].map((x,i)=>(
          <line key={i} x1={x} y1="24" x2={x} y2={i%2===0?30:27} stroke="#fff" strokeWidth="1.5"/>
        ))}
      </g>
    </svg>
  );
}

export function AppleSVG({ size=50 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none">
      <path d="M25 15 C15 15 10 23 10 31 C10 40 16 46 22 46 C24 46 24.5 45 25 45 C25.5 45 26 46 28 46 C34 46 40 39 40 31 C40 24 35 20 30 20 C28 20 26 21 25 21 C25 19 26 16 29 14" 
        fill="#FF6B6B" stroke="none"/>
      <path d="M25 15 C24 12 22 10 19 9" stroke="#8FC9A0" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

// ── Container que distribui e anima os doodles pela tela ───────────────
export default function FloatingDoodles({ density='normal', isMobile }) {
  const items = [
    { Comp:PencilSVG, top:'8%',  left:'6%',  size: isMobile?34:54, delay:0,    duration:6 },
    { Comp:StarSVG,   top:'18%', left:'88%', size: isMobile?22:34, delay:0.5,  duration:5 },
    { Comp:BookSVG,   top:'62%', left:'4%',  size: isMobile?30:50, delay:1,    duration:7 },
    { Comp:RulerSVG,  top:'78%', left:'85%', size: isMobile?28:48, delay:0.3,  duration:6.5 },
    { Comp:StarSVG,   top:'40%', left:'93%', size: isMobile?18:26, delay:1.2,  duration:4.5 },
    { Comp:AppleSVG,  top:'85%', left:'12%', size: isMobile?26:40, delay:0.8,  duration:5.5 },
    { Comp:StarSVG,   top:'10%', left:'45%', size: isMobile?16:24, delay:0.2,  duration:5 },
  ];

  return (
    <div style={{ position:'absolute', inset:0, zIndex:1, pointerEvents:'none', overflow:'hidden' }}>
      {items.map((item, i) => (
        <motion.div
          key={i}
          style={{ position:'absolute', top:item.top, left:item.left }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <item.Comp size={item.size}/>
        </motion.div>
      ))}
    </div>
  );
}