const fs = require('fs');
const content = fs.readFileSync('src/components/RealLanterns.tsx', 'utf-8');

let updated = content;

// Remove GSAP import
updated = updated.replace("import { gsap } from 'gsap';\n", "");
updated = updated.replace("import { gsap } from 'gsap';", "");

// Remove brightness from interface
updated = updated.replace("  brightness: number;\n", "");
updated = updated.replace("  brightness: number;", "");

// Remove brightness init
updated = updated.replace("        brightness: 1, // Less sway amount\n", "");
updated = updated.replace("        brightness: 1, // Less sway amount", "");

// Remove GSAP flicker context block
const gsapStart = "    // GSAP timeline for randomized flicker effect across all lanterns";
const gsapEnd = "    });";
const startIndex = updated.indexOf(gsapStart);
if (startIndex !== -1) {
  const endIndex = updated.indexOf(gsapEnd, startIndex) + gsapEnd.length;
  updated = updated.slice(0, startIndex) + updated.slice(endIndex);
}

// Remove brightness from alpha calculation
updated = updated.replace(
  "ctx.globalAlpha = (l.zDepth < 0.8 ? 0.4 + l.zDepth * 0.6 : 1) * l.brightness;",
  "ctx.globalAlpha = (l.zDepth < 0.8 ? 0.4 + l.zDepth * 0.6 : 1);"
);
updated = updated.replace(
  "// Apply atmospheric perspective and GSAP brightness flicker",
  "// Apply atmospheric perspective"
);

// Remove flickerCtx.revert()
updated = updated.replace("      flickerCtx.revert();\n", "");
updated = updated.replace("      flickerCtx.revert();", "");

fs.writeFileSync('src/components/RealLanterns.tsx', updated, 'utf-8');
console.log("Removed GSAP and brightness");
