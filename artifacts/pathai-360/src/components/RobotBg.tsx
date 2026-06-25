export default function RobotBg() {
  return (
    <div className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0">
      {/* Dark base */}
      <div className="absolute inset-0 bg-[#070e1a]" />

      {/* Grid mesh */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 20 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={`${i * 5.5}%`} x2="100%" y2={`${i * 5.5}%`} stroke="#2dd4bf" strokeWidth="0.6" />
        ))}
        {Array.from({ length: 30 }, (_, i) => (
          <line key={`v${i}`} x1={`${i * 3.5}%`} y1="0" x2={`${i * 3.5}%`} y2="100%" stroke="#2dd4bf" strokeWidth="0.6" />
        ))}
      </svg>

      {/* Ambient glow left */}
      <div className="absolute -left-64 top-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-3xl" />
      {/* Ambient glow right */}
      <div className="absolute -right-32 top-1/3 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-3xl" />
      {/* Ambient glow center */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-teal-500/3 blur-3xl" />

      {/* Robot SVG — right side */}
      <svg
        className="absolute right-0 top-0 h-full opacity-[0.12]"
        style={{ width: "55%" }}
        viewBox="0 0 600 900"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMaxYMid meet"
      >
        <defs>
          <radialGradient id="headGlow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="eyeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0.2" />
          </radialGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0891b2" stopOpacity="0" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e3a4a" />
            <stop offset="100%" stopColor="#0d1f2d" />
          </linearGradient>
          <linearGradient id="panelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a3545" />
            <stop offset="100%" stopColor="#0d1e2a" />
          </linearGradient>
        </defs>

        {/* ── NECK ── */}
        <rect x="255" y="490" width="90" height="60" rx="6" fill="url(#bodyGrad)" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.7" />
        {/* Neck segments */}
        {[0,1,2,3].map(i => (
          <rect key={i} x="263" y={496 + i * 13} width="74" height="8" rx="2" fill="#1a3a4a" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        ))}

        {/* ── SHOULDERS ── */}
        <ellipse cx="300" cy="580" rx="200" ry="55" fill="url(#bodyGrad)" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.8" />
        {/* Shoulder panels */}
        <path d="M100 560 Q130 530 200 540 L240 570 Q170 575 130 590 Z" fill="#1a3a4a" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.6" />
        <path d="M500 560 Q470 530 400 540 L360 570 Q430 575 470 590 Z" fill="#1a3a4a" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.6" />
        {/* Shoulder accent dots */}
        <circle cx="155" cy="562" r="4" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.8" />
        <circle cx="445" cy="562" r="4" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.8" />

        {/* ── UPPER CHEST PANEL ── */}
        <rect x="180" y="575" width="240" height="120" rx="12" fill="url(#bodyGrad)" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.9" />
        {/* Chest core reactor */}
        <circle cx="300" cy="635" r="35" fill="#0d1f2d" stroke="#2dd4bf" strokeWidth="1" opacity="0.9" />
        <circle cx="300" cy="635" r="25" fill="url(#coreGlow)" opacity="0.5" />
        <circle cx="300" cy="635" r="15" fill="#0d1f2d" stroke="#22d3ee" strokeWidth="1.5" filter="url(#softGlow)" />
        <circle cx="300" cy="635" r="7" fill="#2dd4bf" filter="url(#glow)" opacity="0.9" />
        {/* Chest panel lines */}
        <line x1="200" y1="600" x2="280" y2="600" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.5" />
        <line x1="320" y1="600" x2="390" y2="600" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.5" />
        <rect x="195" y="670" width="70" height="15" rx="3" fill="#1a3a4a" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.6" />
        <rect x="335" y="670" width="70" height="15" rx="3" fill="#1a3a4a" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.6" />

        {/* ── LOWER BODY ── */}
        <rect x="185" y="690" width="230" height="160" rx="10" fill="url(#bodyGrad)" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.7" />
        {/* Panel grid */}
        {[0,1,2,3].map(i => (
          <line key={i} x1="185" y1={710 + i * 35} x2="415" y2={710 + i * 35} stroke="#2dd4bf" strokeWidth="0.3" opacity="0.3" />
        ))}
        <line x1="300" y1="690" x2="300" y2="850" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.3" />
        {/* Panel dots */}
        {[[210,715],[390,715],[210,785],[390,785],[210,820],[390,820]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="2.5" fill="#2dd4bf" opacity="0.4" />
        ))}

        {/* ── HEAD GLOW ── */}
        <ellipse cx="300" cy="300" rx="200" ry="210" fill="url(#headGlow)" opacity="0.4" />

        {/* ── HEAD SHELL ── */}
        {/* Main head shape */}
        <path d="M165 230 Q155 180 180 130 Q210 70 300 60 Q390 70 420 130 Q445 180 435 230 L440 360 Q440 430 400 460 Q360 480 300 485 Q240 480 200 460 Q160 430 160 360 Z"
          fill="url(#panelGrad)" stroke="#2dd4bf" strokeWidth="1" opacity="0.95" />

        {/* Head side panels */}
        <path d="M160 260 Q130 260 115 290 Q105 320 120 345 Q135 365 160 360" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.6" opacity="0.8" />
        <path d="M440 260 Q470 260 485 290 Q495 320 480 345 Q465 365 440 360" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.6" opacity="0.8" />
        {/* Side ear details */}
        <circle cx="118" cy="305" r="8" fill="#0d1f2d" stroke="#2dd4bf" strokeWidth="0.8" />
        <circle cx="118" cy="305" r="3" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.8" />
        <circle cx="482" cy="305" r="8" fill="#0d1f2d" stroke="#2dd4bf" strokeWidth="0.8" />
        <circle cx="482" cy="305" r="3" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.8" />

        {/* Head top panel */}
        <path d="M210 110 Q250 80 300 75 Q350 80 390 110 L395 145 Q350 120 300 115 Q250 120 205 145 Z" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.8" />
        {/* Top antenna */}
        <line x1="300" y1="75" x2="300" y2="30" stroke="#2dd4bf" strokeWidth="1.5" opacity="0.7" />
        <circle cx="300" cy="25" r="6" fill="#2dd4bf" filter="url(#glow)" opacity="0.9" />
        <circle cx="300" cy="25" r="3" fill="white" opacity="0.8" />
        {/* Side antennae */}
        <line x1="195" y1="120" x2="165" y2="75" stroke="#2dd4bf" strokeWidth="1" opacity="0.5" />
        <circle cx="162" cy="72" r="3.5" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.7" />
        <line x1="405" y1="120" x2="435" y2="75" stroke="#2dd4bf" strokeWidth="1" opacity="0.5" />
        <circle cx="438" cy="72" r="3.5" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.7" />

        {/* ── VISOR (eye band) ── */}
        <rect x="168" y="240" width="264" height="80" rx="12" fill="#051218" stroke="#2dd4bf" strokeWidth="1.5" opacity="0.95" />
        {/* Visor inner glow */}
        <rect x="172" y="244" width="256" height="72" rx="10" fill="url(#eyeGlow)" opacity="0.15" />
        {/* Visor scan line */}
        <line x1="172" y1="280" x2="428" y2="280" stroke="#2dd4bf" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />

        {/* Main eyes */}
        <rect x="185" y="252" width="100" height="55" rx="8" fill="#061820" stroke="#2dd4bf" strokeWidth="1" />
        <rect x="315" y="252" width="100" height="55" rx="8" fill="#061820" stroke="#2dd4bf" strokeWidth="1" />
        {/* Eye glow fill */}
        <rect x="187" y="254" width="96" height="51" rx="6" fill="url(#eyeGlow)" opacity="0.3" />
        <rect x="317" y="254" width="96" height="51" rx="6" fill="url(#eyeGlow)" opacity="0.3" />
        {/* Eye iris */}
        <ellipse cx="235" cy="279" rx="28" ry="20" fill="#0d2a38" stroke="#2dd4bf" strokeWidth="1.2" filter="url(#softGlow)" />
        <ellipse cx="365" cy="279" rx="28" ry="20" fill="#0d2a38" stroke="#2dd4bf" strokeWidth="1.2" filter="url(#softGlow)" />
        {/* Eye pupil */}
        <ellipse cx="235" cy="279" rx="14" ry="11" fill="#2dd4bf" opacity="0.5" filter="url(#glow)" />
        <ellipse cx="365" cy="279" rx="14" ry="11" fill="#2dd4bf" opacity="0.5" filter="url(#glow)" />
        <circle cx="235" cy="279" r="5" fill="#2dd4bf" filter="url(#glow)" />
        <circle cx="365" cy="279" r="5" fill="#2dd4bf" filter="url(#glow)" />
        <circle cx="238" cy="276" r="2" fill="white" opacity="0.7" />
        <circle cx="368" cy="276" r="2" fill="white" opacity="0.7" />

        {/* ── NOSE PANEL ── */}
        <rect x="278" y="345" width="44" height="30" rx="5" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.7" />
        <line x1="285" y1="352" x2="315" y2="352" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.5" />
        <line x1="285" y1="358" x2="315" y2="358" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.5" />
        <line x1="285" y1="364" x2="315" y2="364" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.5" />

        {/* ── MOUTH GRILLE ── */}
        <rect x="210" y="400" width="180" height="50" rx="8" fill="#061820" stroke="#2dd4bf" strokeWidth="0.8" opacity="0.9" />
        {[0,1,2,3,4,5,6].map(i => (
          <rect key={i} x={218 + i * 24} y="408" width="14" height="34" rx="2" fill="#1a3a4a" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.6" />
        ))}
        {/* Speaker glow */}
        <rect x="212" y="402" width="176" height="46" rx="7" fill="#2dd4bf" opacity="0.04" />

        {/* ── CHEEK CIRCUIT PANELS ── */}
        {/* Left cheek */}
        <rect x="170" y="340" width="85" height="55" rx="6" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.6" />
        <line x1="178" y1="350" x2="248" y2="350" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        <line x1="178" y1="360" x2="248" y2="360" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        <circle cx="185" cy="372" r="3" fill="#2dd4bf" opacity="0.5" />
        <circle cx="200" cy="372" r="3" fill="#2dd4bf" opacity="0.3" />
        <circle cx="215" cy="372" r="3" fill="#2dd4bf" opacity="0.5" />
        {/* Right cheek */}
        <rect x="345" y="340" width="85" height="55" rx="6" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.6" />
        <line x1="353" y1="350" x2="423" y2="350" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        <line x1="353" y1="360" x2="423" y2="360" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        <circle cx="385" cy="372" r="3" fill="#2dd4bf" opacity="0.5" />
        <circle cx="400" cy="372" r="3" fill="#2dd4bf" opacity="0.3" />
        <circle cx="415" cy="372" r="3" fill="#2dd4bf" opacity="0.5" />

        {/* ── FOREHEAD PANEL ── */}
        <rect x="235" y="155" width="130" height="40" rx="6" fill="#1a3545" stroke="#2dd4bf" strokeWidth="0.4" opacity="0.8" />
        <line x1="243" y1="165" x2="357" y2="165" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        <line x1="243" y1="175" x2="357" y2="175" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        <line x1="243" y1="185" x2="357" y2="185" stroke="#2dd4bf" strokeWidth="0.3" opacity="0.5" />
        {/* Forehead indicator */}
        <circle cx="300" cy="175" r="6" fill="#0d1f2d" stroke="#2dd4bf" strokeWidth="0.8" />
        <circle cx="300" cy="175" r="3" fill="#2dd4bf" filter="url(#softGlow)" opacity="0.8" />

        {/* ── FLOATING DATA PARTICLES ── */}
        {[[80,100],[520,150],[60,400],[530,350],[90,600],[510,580],[150,800],[460,750]].map(([x,y],i) => (
          <circle key={`p${i}`} cx={x} cy={y} r={1.5 + (i % 2)} fill="#2dd4bf" opacity={0.2 + (i % 3) * 0.1} />
        ))}

        {/* Circuit trace lines */}
        <path d="M160 360 L80 360 L80 420 L50 420" stroke="#2dd4bf" strokeWidth="0.4" fill="none" opacity="0.3" strokeDasharray="4 4" />
        <path d="M440 360 L520 360 L520 420 L550 420" stroke="#2dd4bf" strokeWidth="0.4" fill="none" opacity="0.3" strokeDasharray="4 4" />
        <path d="M300 485 L300 540" stroke="#2dd4bf" strokeWidth="0.5" fill="none" opacity="0.5" />
      </svg>
    </div>
  );
}
