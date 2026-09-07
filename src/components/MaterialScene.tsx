import type { CSSProperties } from "react";
export const materialNames = ["Cal mineral", "Nogal natural", "Microcemento", "Concreto aparente"];
/** Each tile is an actual material study, rather than a hue filter over a room. */
export function MaterialScene({ material, className = "" }: { material: number; className?: string }) {
  return <div role="img" aria-label={`Estudio visual del mismo ambiente con ${materialNames[material].toLowerCase()}`} className={`material-scene ${className}`} style={{ "--tile-x": material % 2, "--tile-y": Math.floor(material / 2) } as CSSProperties} />;
}
