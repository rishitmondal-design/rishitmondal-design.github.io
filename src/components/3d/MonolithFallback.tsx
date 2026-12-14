interface MonolithFallbackProps {
  className?: string;
}

/**
 * High-craft optical glass & dark-chrome R sculpture fallback for mobile,
 * reduced-motion users, or devices without WebGL. Mirrors the exact hero
 * composition: freestanding glass R, two-tiered dark chrome pedestal, and
 * sweeping emerald-lime & cyan volumetric studio illumination.
 */
export function MonolithFallback({ className = '' }: MonolithFallbackProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-visible select-none ${className}`}
      role="img"
      aria-label="Sculpted optical glass and dark chrome R emblem on circular pedestal"
    >
      {/* Sweeping Emerald-Lime Diagonal Light Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 opacity-90"
        style={{
          background:
            'radial-gradient(60% 34% at 54% 40%, rgba(160, 255, 40, 0.34), rgba(22, 214, 160, 0.14) 52%, transparent 78%), radial-gradient(48% 48% at 74% 58%, rgba(40, 190, 255, 0.30), transparent 72%)',
          transform: 'rotate(-24deg)',
        }}
      />

      {/* Sculpted Glass-and-Chrome Capital R + Circular Pedestal SVG */}
      <svg
        viewBox="0 0 420 440"
        className="relative z-10 h-[320px] w-[320px] sm:h-[390px] sm:w-[390px] drop-shadow-[0_28px_50px_rgba(0,0,0,0.9)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Outer optical crystal bevel gradient */}
          <linearGradient id="glassBevel" x1="78" y1="36" x2="340" y2="368" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="28%" stopColor="#A6D9F5" stopOpacity="0.52" />
            <stop offset="56%" stopColor="#39D9FF" stopOpacity="0.82" />
            <stop offset="82%" stopColor="#C8FF16" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7AF542" stopOpacity="0.6" />
          </linearGradient>

          {/* Smoked glass body fill */}
          <linearGradient id="glassBody" x1="90" y1="44" x2="318" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D2A38" stopOpacity="0.92" />
            <stop offset="38%" stopColor="#0A111A" stopOpacity="0.86" />
            <stop offset="68%" stopColor="#0C2438" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#264D14" stopOpacity="0.92" />
          </linearGradient>

          {/* Right leg lime caustic glow */}
          <linearGradient id="limeCaustic" x1="205" y1="212" x2="318" y2="348" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C8FF16" stopOpacity="0.12" />
            <stop offset="65%" stopColor="#B8FF16" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E0FF66" stopOpacity="0.85" />
          </linearGradient>

          {/* Cyan inner refraction glow */}
          <linearGradient id="cyanRefract" x1="250" y1="62" x2="328" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#39D9FF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#1A75FF" stopOpacity="0.1" />
          </linearGradient>

          {/* Dark chrome pedestal surface */}
          <linearGradient id="pedestalChrome" x1="56" y1="358" x2="366" y2="398" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#080B10" />
            <stop offset="28%" stopColor="#232B36" />
            <stop offset="52%" stopColor="#0B1017" />
            <stop offset="76%" stopColor="#2A3E52" />
            <stop offset="100%" stopColor="#090D14" />
          </linearGradient>

          {/* Floor reflection gradients */}
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C8FF16" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#39D9FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#050912" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Floor Reflection */}
        <ellipse cx="210" cy="396" rx="176" ry="32" fill="url(#floorGlow)" />

        {/* Two-Tiered Circular Dark Brushed-Chrome Pedestal */}
        <g>
          {/* Lower Tier */}
          <path
            d="M52 374 C52 396 122 412 210 412 C298 412 368 396 368 374 L368 358 C368 380 298 396 210 396 C122 396 52 380 52 358 Z"
            fill="url(#pedestalChrome)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />
          <ellipse
            cx="210"
            cy="358"
            rx="158"
            ry="28"
            fill="#0D131C"
            stroke="rgba(200,255,22,0.22)"
            strokeWidth="1.2"
          />
          {/* Upper Tier */}
          <path
            d="M72 354 C72 372 134 386 210 386 C286 386 348 372 348 354 L348 342 C348 360 286 374 210 374 C134 374 72 360 72 342 Z"
            fill="url(#pedestalChrome)"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1.2"
          />
          <ellipse
            cx="210"
            cy="342"
            rx="138"
            ry="23"
            fill="#101824"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1.3"
          />
          {/* Pedestal Top Lime & Cyan Caustic Bounce */}
          <ellipse cx="242" cy="346" rx="74" ry="11" fill="#C8FF16" fillOpacity="0.22" />
          <ellipse cx="145" cy="348" rx="46" ry="8" fill="#39D9FF" fillOpacity="0.2" />
        </g>

        {/* Sculpted 3D Extruded Back Depth Layer of the R */}
        <path
          d="M112 346 H166 V226 L248 346 H316 L240 210 C294 192 324 156 324 110 C324 62 284 36 222 36 H112 V94 H216 C246 94 260 106 260 124 C260 142 246 154 216 154 H112 V346 Z"
          transform="translate(14, -10)"
          fill="#070D14"
          stroke="url(#cyanRefract)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Primary Optical Glass Capital R Body */}
        <path
          d="M104 348 H158 V226 L242 348 H310 L232 210 C288 192 318 156 318 110 C318 62 278 36 216 36 H104 V94 H210 C240 94 254 106 254 124 C254 142 240 154 210 154 H104 V348 Z"
          fill="url(#glassBody)"
          stroke="url(#glassBevel)"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />

        {/* Neon-Lime Internal Caustic Highlight on Diagonal Leg */}
        <path
          d="M170 226 L246 344 H302 L226 210 Z"
          fill="url(#limeCaustic)"
        />

        {/* Specular Top Chrome Glint */}
        <path
          d="M110 42 H218 C272 42 308 66 310 110"
          stroke="#FFFFFF"
          strokeOpacity="0.8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M110 160 H208 C242 160 258 144 258 124"
          stroke="#39D9FF"
          strokeOpacity="0.65"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
