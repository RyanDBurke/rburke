<!-- The top half of a phone showing a dealer's vehicle page, drawn in DealerOn's orange and navy.
     Pointing at the card it's on swipes to the next car, a blue one. -->
<template>
  <svg viewBox="0 0 230 250" role="img" aria-label="A phone showing a Chevrolet dealer's website">
    <defs>
      <g id="dealer-car">
        <ellipse cx="115" cy="208" rx="58" ry="4" fill="#d9dee8" />
        <rect x="68" y="190" width="18" height="18" rx="4" fill="#0b1730" />
        <rect x="144" y="190" width="18" height="18" rx="4" fill="#0b1730" />
        <rect x="62" y="143" width="14" height="9" rx="4" class="trim" />
        <rect x="154" y="143" width="14" height="9" rx="4" class="trim" />
        <path d="M77 152L90 126Q93 121 100 121H130Q137 121 140 126L153 152Z" class="trim" />
        <path d="M84 150L94 130Q95 127 99 127H131Q135 127 136 130L146 150Z" fill="#18315d" />
        <path d="M99 150L110 127H121L110 150Z" fill="#ffffff" opacity=".18" />
        <path d="M66 160Q68 150 80 149H150Q162 150 164 160L167 186Q167 197 160 197H70Q63 197 63 186Z" class="paint" />
        <path d="M82 151Q86 160 88 161H142Q144 160 148 151" fill="none" class="crease" stroke-width="1.5" />
        <path d="M69 163L87 166V172L71 171Z" fill="#ffffff" stroke="#18315d" stroke-width="1.5" />
        <path d="M161 163L143 166V172L159 171Z" fill="#ffffff" stroke="#18315d" stroke-width="1.5" />
        <rect x="91" y="165" width="48" height="12" rx="4" fill="#18315d" />
        <path d="M95 169H135M95 173H135" stroke="#5c7099" stroke-width="1" />
        <rect x="72" y="183" width="86" height="9" rx="4.5" fill="#18315d" />
        <rect x="103" y="183" width="24" height="9" rx="1.5" fill="#ffffff" />
      </g>
      <!-- Where the big car shows: the screen, between the button and the small pictures. -->
      <clipPath id="dealer-swipe"><rect x="12" y="115" width="206" height="102" /></clipPath>
    </defs>
    <!-- The phone: buttons, frame, screen. -->
    <rect x="3" y="0" width="224" height="480" rx="42" fill="#18315d" />
    <rect x="0" y="84" width="4" height="26" rx="2" fill="#0f2246" />
    <rect x="0" y="118" width="4" height="26" rx="2" fill="#0f2246" />
    <rect x="226" y="98" width="4" height="40" rx="2" fill="#0f2246" />
    <rect x="6" y="3" width="218" height="474" rx="39" fill="#0a1328" />
    <rect x="12" y="9" width="206" height="462" rx="33" fill="#ffffff" />
    <!-- The address bar and the site's header. -->
    <path d="M12 56V42A33 33 0 0 1 45 9H185A33 33 0 0 1 218 42V56Z" fill="#eef1f6" />
    <rect x="83" y="16" width="64" height="18" rx="9" fill="#0a1328" />
    <text x="115" y="49" text-anchor="middle" font-size="9" fill="#4b5876">rothbardchevy.com</text>
    <rect x="12" y="56" width="206" height="30" fill="#18315d" />
    <rect x="12" y="86" width="206" height="3" fill="#ff7319" />
    <text x="24" y="75" font-size="12" font-weight="600" fill="#ffffff">Rothbard Chevrolet</text>
    <path d="M192 66H206M192 71H206M192 76H206" stroke="#ffffff" stroke-width="1.8" />
    <!-- The car, with more pictures of it below. -->
    <rect x="62" y="96" width="106" height="18" rx="9" fill="#ffffff" stroke="#18315d" stroke-width="1" />
    <text x="115" y="108.5" text-anchor="middle" font-size="9" font-weight="500" fill="#18315d">Check availability</text>
    <g clip-path="url(#dealer-swipe)">
      <use class="first" href="#dealer-car" />
      <g class="next"><use class="blue" href="#dealer-car" /></g>
    </g>
    <path d="M34 158L27 165L34 172M196 158L203 165L196 172" fill="none" stroke="#8a96b0" stroke-width="2.2" />
    <rect x="18" y="221" width="44" height="40" rx="3" fill="#f3f5f9" stroke="#dfe3eb" stroke-width="1" />
    <use href="#dealer-car" transform="translate(0.9 183.24) scale(.34)" />
    <rect x="68" y="221" width="44" height="40" rx="3" fill="#f3f5f9" stroke="#dfe3eb" stroke-width="1" />
    <use href="#dealer-car" transform="translate(50.9 183.24) scale(.34)" />
    <rect x="118" y="221" width="44" height="40" rx="3" fill="#f3f5f9" stroke="#dfe3eb" stroke-width="1" />
    <use class="blue" href="#dealer-car" transform="translate(100.9 183.24) scale(.34)" />
    <rect x="168" y="221" width="44" height="40" rx="3" fill="#f3f5f9" stroke="#dfe3eb" stroke-width="1" />
    <use href="#dealer-car" transform="translate(150.9 183.24) scale(.34)" />
    <!-- Around the picture of the car that's showing. -->
    <rect class="picked" x="68" y="221" width="44" height="40" rx="3" fill="none" stroke="#ff7319" stroke-width="2" />
  </svg>
</template>

<style scoped>
.paint { fill: var(--paint, #ff7319); }
.trim { fill: var(--trim, #d95a08); }
.crease { stroke: var(--trim, #d95a08); }
.blue { --paint: #3f7fe0; --trim: #2a5cb0; }

.next { transform: translateX(206px); }

/* Only with a mouse, since phones keep the last thing tapped hovered. */
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .first, .next, .picked { transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
  .flip:hover .first { transform: translateX(-206px); }
  .flip:hover .next { transform: none; }
  .flip:hover .picked { transform: translateX(50px); }
}
</style>
