import React from 'react';

/** Decorative drawing for the start screen: an open fridge, lit from inside. */
const FridgeScene: React.FC = () => (
  <svg className="scene" viewBox="0 0 440 560" aria-hidden="true">
    <rect x="8" y="8" width="424" height="532" rx="28" fill="#c9d7db" />
    <rect x="44" y="540" width="40" height="12" rx="4" fill="#8fa3aa" />
    <rect x="356" y="540" width="40" height="12" rx="4" fill="#8fa3aa" />
    <rect x="28" y="28" width="384" height="492" rx="14" fill="#eaf4f6" />
    <rect x="28" y="28" width="384" height="16" rx="8" fill="#fff6d6" />
    <rect x="28" y="196" width="384" height="8" fill="#a9c3ca" />
    <rect x="28" y="348" width="384" height="8" fill="#a9c3ca" />

    {/* top shelf: milk, jam, cheese */}
    <path d="M60 196V100l14-26h44l14 26v96z" fill="#ffffff" />
    <path d="M60 100h72v96H60z" fill="#f8fbfc" /><path d="M60 128h72v36H60z" fill="#3f7fa6" />
    <path d="M74 74h44l14 26H60z" fill="#dbe7ea" /><rect x="74" y="64" width="44" height="12" rx="2" fill="#3f7fa6" />
    <rect x="158" y="126" width="60" height="70" rx="10" fill="#a8324a" /><rect x="154" y="112" width="68" height="18" rx="5" fill="#e8c65a" /><rect x="168" y="148" width="40" height="26" rx="3" fill="#fbf3e4" />
    <path d="M250 196v-34l132-32v66z" fill="#f0c04f" /><path d="M250 162l132-32-26-10z" fill="#f8d97e" />
    <circle cx="288" cy="178" r="8" fill="#d9a233" /><circle cx="330" cy="166" r="10" fill="#d9a233" /><circle cx="358" cy="184" r="6" fill="#d9a233" />

    {/* middle shelf: eggs, bottle, tomatoes */}
    {[72, 108, 144].map(x => <ellipse key={x} cx={x} cy="312" rx="17" ry="22" fill={x === 108 ? '#e9c6a2' : '#f6e3cd'} />)}
    <path d="M48 316h120l-8 32H56z" fill="#8b9aa0" />
    <path d="M200 348v-74c0-14 10-16 10-30v-14h24v14c0 14 10 16 10 30v74z" fill="#4c7a3a" /><rect x="200" y="288" width="44" height="34" fill="#f4efd9" /><rect x="208" y="222" width="28" height="12" rx="3" fill="#2f4f25" />
    <circle cx="292" cy="322" r="26" fill="#d2462f" /><circle cx="346" cy="322" r="26" fill="#d2462f" /><circle cx="319" cy="282" r="25" fill="#e05a40" />
    {[[292, 298], [346, 298], [319, 259]].map(([x, y]) => <path key={x} d={`M${x} ${y}l-11-3 7 7-3 6 7-4 7 4-3-6 7-7z`} fill="#3d6f35" />)}

    {/* crisper drawer: leek, carrots, lettuce behind frosted glass */}
    <path d="M70 500l22-124 12-4 10 6-20 122z" fill="#f3f7e6" /><path d="M88 402l8-30-10-12 16 6 12-10-2 18 6 4-12 28z" fill="#4f8a3f" />
    {[150, 186, 222].map((x, i) => <g key={x}><path d={`M${x} ${396 + i * 4}c0-8 28-8 28 0l-10 96h-8z`} fill={i === 1 ? '#e98a35' : '#dd7823'} /><path d={`M${x + 14} ${394 + i * 4}l-10-22 9 6 3-12 4 12 8-6z`} fill="#4f8a3f" /></g>)}
    <circle cx="328" cy="432" r="56" fill="#6ea352" /><circle cx="306" cy="420" r="34" fill="#86b866" /><circle cx="352" cy="424" r="32" fill="#96c476" /><circle cx="328" cy="448" r="30" fill="#b3d793" />
    <rect x="44" y="436" width="352" height="76" rx="10" fill="#dceaee" opacity=".82" /><rect x="180" y="452" width="80" height="10" rx="5" fill="#a9c3ca" />
  </svg>
);

export default FridgeScene;
