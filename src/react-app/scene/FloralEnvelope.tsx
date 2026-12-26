type Props = {
  className?: string
}

export function FloralEnvelope({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="envPaper" x1="80" y1="68" x2="262" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff8f4" />
          <stop offset="55%" stopColor="#f9e6df" />
          <stop offset="100%" stopColor="#eed2c8" />
        </linearGradient>
        <linearGradient id="envFlap" x1="120" y1="62" x2="236" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffaf7" />
          <stop offset="100%" stopColor="#f3d6cc" />
        </linearGradient>
        <linearGradient id="leafWarm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8d916a" />
          <stop offset="100%" stopColor="#5d6448" />
        </linearGradient>
        <linearGradient id="leafSoft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#aeb38a" />
          <stop offset="100%" stopColor="#777e5a" />
        </linearGradient>
        <linearGradient id="ribbonPink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8a7b3" />
          <stop offset="50%" stopColor="#d48494" />
          <stop offset="100%" stopColor="#b56475" />
        </linearGradient>
        <radialGradient id="waxSeal" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#d46e7c" />
          <stop offset="65%" stopColor="#a94756" />
          <stop offset="100%" stopColor="#7f2e3b" />
        </radialGradient>
        <radialGradient id="petalIvory" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fffdfb" />
          <stop offset="65%" stopColor="#fbe6e3" />
          <stop offset="100%" stopColor="#e5b8b8" />
        </radialGradient>
        <radialGradient id="roseBlush" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fce2e6" />
          <stop offset="60%" stopColor="#e59eac" />
          <stop offset="100%" stopColor="#b96778" />
        </radialGradient>
        <filter id="softShadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#7a4450" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Back botanical foliage - upper left spray */}
      <g stroke="#54563d" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M126 112 C104 82, 86 58, 66 36" fill="none" />
        <path d="M108 88 C92 78, 76 74, 58 76 C70 90, 88 94, 108 88Z" fill="url(#leafWarm)" />
        <path d="M96 72 C84 56, 78 40, 78 24 C92 36, 100 52, 96 72Z" fill="url(#leafSoft)" />
        <path d="M84 56 C66 50, 50 48, 36 52 C48 64, 66 66, 84 56Z" fill="url(#leafSoft)" />
        <path d="M114 98 C94 98, 76 102, 62 112 C78 118, 98 114, 114 98Z" fill="url(#leafWarm)" />
        <path d="M132 96 C126 74, 126 54, 134 38 C144 54, 144 74, 132 96Z" fill="url(#leafSoft)" />
        <path d="M148 92 C148 72, 154 54, 166 42 C170 58, 164 78, 148 92Z" fill="url(#leafWarm)" />
      </g>

      {/* Back botanical foliage - upper right & lower right spray */}
      <g stroke="#54563d" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M234 148 C262 126, 286 108, 314 92" fill="none" />
        <path d="M254 132 C264 112, 276 96, 294 84 C290 104, 276 122, 254 132Z" fill="url(#leafSoft)" />
        <path d="M270 124 C288 116, 306 114, 322 118 C308 130, 288 134, 270 124Z" fill="url(#leafWarm)" />
        <path d="M244 156 C268 152, 292 154, 312 164 C292 174, 266 172, 244 156Z" fill="url(#leafSoft)" />
        <path d="M236 176 C262 180, 284 190, 300 206 C276 208, 252 196, 236 176Z" fill="url(#leafWarm)" />
        <path d="M214 196 C234 210, 250 226, 258 246 C236 240, 220 222, 214 196Z" fill="url(#leafSoft)" />
      </g>

      {/* Lower left foliage */}
      <g stroke="#54563d" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 156 C94 162, 70 174, 52 192 C76 194, 102 182, 120 156Z" fill="url(#leafWarm)" />
        <path d="M138 182 C112 198, 92 216, 80 238 C106 232, 126 212, 138 182Z" fill="url(#leafSoft)" />
        <path d="M168 194 C150 214, 138 234, 134 254 C156 244, 170 222, 168 194Z" fill="url(#leafWarm)" />
      </g>

      {/* Tilted watercolor wedding envelope */}
      <g transform="rotate(11 180 132)" filter="url(#softShadow)">
        <rect
          x="96"
          y="74"
          width="168"
          height="112"
          rx="4"
          fill="url(#envPaper)"
          stroke="#9c726c"
          strokeWidth="1.3"
        />
        {/* Bottom inner fold lines */}
        <path
          d="M98 184 L164 128 M262 184 L196 128"
          stroke="#c8a29a"
          strokeWidth="1.1"
          opacity="0.7"
        />
        {/* Top triangular flap */}
        <path
          d="M97 76 L180 144 L263 76 Z"
          fill="url(#envFlap)"
          stroke="#9c726c"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Delicate inner gilt line on flap */}
        <path
          d="M108 82 L180 136 L252 82"
          stroke="#d4a79e"
          strokeWidth="0.9"
          fill="none"
          opacity="0.75"
        />
      </g>

      {/* Silk ribbon bow & trailing tails */}
      <g stroke="#8e4f5c" strokeWidth="1.15" strokeLinejoin="round">
        {/* Left & right ribbon tails */}
        <path
          d="M174 166 C158 190, 146 214, 138 242 C148 236, 156 238, 160 244 C166 218, 174 194, 184 170 Z"
          fill="url(#ribbonPink)"
        />
        <path
          d="M188 166 C206 188, 224 212, 240 238 C230 234, 222 238, 218 244 C206 218, 194 194, 180 172 Z"
          fill="url(#ribbonPink)"
        />
        {/* Bow loops */}
        <path
          d="M176 164 C150 150, 128 158, 134 176 C140 190, 162 182, 178 168 Z"
          fill="url(#ribbonPink)"
        />
        <path
          d="M186 164 C214 148, 238 156, 232 174 C226 188, 202 182, 184 168 Z"
          fill="url(#ribbonPink)"
        />
      </g>

      {/* Wax seal at envelope flap tip */}
      <g>
        <circle cx="180" cy="158" r="13.5" fill="url(#waxSeal)" stroke="#752b38" strokeWidth="1.2" />
        <circle cx="180" cy="158" r="9.5" fill="none" stroke="#f0b6bf" strokeWidth="0.9" opacity="0.7" />
        <path
          d="M176 156 C176 153, 180 153, 180 156 C180 153, 184 153, 184 156 C184 160, 180 163, 180 163 C180 163, 176 160, 176 156 Z"
          fill="#f7cdd4"
          opacity="0.85"
        />
      </g>

      {/* Foreground watercolor floral clusters hugging left, bottom, and right */}
      {/* Upper-left blush rosebuds */}
      <g stroke="#8e5a63" strokeWidth="1">
        <circle cx="106" cy="70" r="8" fill="url(#roseBlush)" />
        <circle cx="122" cy="58" r="6.5" fill="url(#roseBlush)" />
        <circle cx="92" cy="88" r="6" fill="url(#roseBlush)" />
      </g>

      {/* Left large ivory blossom */}
      <g transform="translate(110 154)" stroke="#9e7478" strokeWidth="1">
        <ellipse cx="0" cy="-14" rx="9" ry="13" fill="url(#petalIvory)" />
        <ellipse cx="13" cy="-4" rx="9" ry="13" transform="rotate(72 13 -4)" fill="url(#petalIvory)" />
        <ellipse cx="8" cy="12" rx="9" ry="13" transform="rotate(144 8 12)" fill="url(#petalIvory)" />
        <ellipse cx="-8" cy="12" rx="9" ry="13" transform="rotate(216 -8 12)" fill="url(#petalIvory)" />
        <ellipse cx="-13" cy="-4" rx="9" ry="13" transform="rotate(288 -13 -4)" fill="url(#petalIvory)" />
        <circle cx="0" cy="0" r="5" fill="#d9a17a" stroke="none" />
        <circle cx="-1.5" cy="-1.5" r="1.4" fill="#fff4d6" stroke="none" />
        <circle cx="2" cy="1" r="1.2" fill="#fff4d6" stroke="none" />
      </g>

      {/* Bottom-left rose */}
      <g transform="translate(148 188)" stroke="#8f5862" strokeWidth="1">
        <circle cx="0" cy="0" r="16" fill="url(#roseBlush)" />
        <path d="M-9 -4 C-4 -11, 7 -11, 10 -3 C11 5, 3 10, -4 8 C-10 6, -11 0, -6 -4 C-1 -7, 5 -5, 4 1" fill="none" stroke="#fff3f5" strokeWidth="1.2" opacity="0.75" />
      </g>

      {/* Right large ivory blossom */}
      <g transform="translate(242 178)" stroke="#9e7478" strokeWidth="1">
        <ellipse cx="0" cy="-13" rx="8.5" ry="12.5" fill="url(#petalIvory)" />
        <ellipse cx="12" cy="-4" rx="8.5" ry="12.5" transform="rotate(72 12 -4)" fill="url(#petalIvory)" />
        <ellipse cx="8" cy="11" rx="8.5" ry="12.5" transform="rotate(144 8 11)" fill="url(#petalIvory)" />
        <ellipse cx="-8" cy="11" rx="8.5" ry="12.5" transform="rotate(216 -8 11)" fill="url(#petalIvory)" />
        <ellipse cx="-12" cy="-4" rx="8.5" ry="12.5" transform="rotate(288 -12 -4)" fill="url(#petalIvory)" />
        <circle cx="0" cy="0" r="4.8" fill="#d9a17a" stroke="none" />
        <circle cx="-1" cy="-1" r="1.3" fill="#fff4d6" stroke="none" />
      </g>

      {/* Bottom-center ivory blossom */}
      <g transform="translate(196 206)" stroke="#9e7478" strokeWidth="1">
        <ellipse cx="0" cy="-11" rx="7.5" ry="11" fill="url(#petalIvory)" />
        <ellipse cx="10" cy="-3" rx="7.5" ry="11" transform="rotate(72 10 -3)" fill="url(#petalIvory)" />
        <ellipse cx="6.5" cy="9.5" rx="7.5" ry="11" transform="rotate(144 6.5 9.5)" fill="url(#petalIvory)" />
        <ellipse cx="-6.5" cy="9.5" rx="7.5" ry="11" transform="rotate(216 -6.5 9.5)" fill="url(#petalIvory)" />
        <ellipse cx="-10" cy="-3" rx="7.5" ry="11" transform="rotate(288 -10 -3)" fill="url(#petalIvory)" />
        <circle cx="0" cy="0" r="4.2" fill="#d9a17a" stroke="none" />
      </g>

      {/* Right blush rose & small buds */}
      <g stroke="#8f5862" strokeWidth="1">
        <circle cx="268" cy="146" r="11" fill="url(#roseBlush)" />
        <path d="M262 144 C265 139, 272 140, 273 145 C273 150, 267 152, 264 149" fill="none" stroke="#fff3f5" strokeWidth="1.1" opacity="0.75" />
        <circle cx="284" cy="128" r="6.5" fill="url(#roseBlush)" />
        <circle cx="222" cy="196" r="7.5" fill="url(#roseBlush)" />
        <circle cx="88" cy="178" r="6.5" fill="url(#roseBlush)" />
      </g>
    </svg>
  )
}
