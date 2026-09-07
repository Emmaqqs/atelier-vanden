import fs from 'node:fs/promises';
const edit = async (file, transform) => { const old = await fs.readFile(file, 'utf8'); await fs.writeFile(file, transform(old)); };
await edit('src/components/Hero.tsx', s => s.replace('useRef, useState','useRef').replace('ArrowDown, ArrowUpRight, Moon, Sun, Sunset','ArrowDown, ArrowUpRight').replace('  const [light, setLight] = useState("day");\n','').replace(/  const lighting = \{[\s\S]*?\}\[light\];\n/,'').replace('style={{ filter: lighting, transition: "filter 900ms ease" }}','').replace(/        <div className="light-control">[\s\S]*?(?=        <a href="#proyectos" className="hero-project-note">)/,''));
await edit('src/components/EstimatorWizard.tsx', s => {
  s=s.replace('  const [property,', '  const [step, setStep] = useState(0);\n  const [property,');
  s=s.replace('<div className="planner-grid">', '<div className="planning-steps" role="group" aria-label="Pasos del planificador">{["Espacio", "Superficie", "Alcance", "Resumen"].map((label, index) => <button key={label} aria-pressed={step === index} onClick={() => setStep(index)}><span>0{index + 1}</span>{label}</button>)}</div>\n      <div className="planner-grid" data-step={step}>');
  let count=0; s=s.replaceAll('<fieldset>',()=>`<fieldset hidden={step !== ${count++}}>`);
  s=s.replace('        <aside className="planner-result">','        <aside className="planner-result" aria-label="Resumen de tu proyecto">');
  s=s.replace(/          <h3>[\s\S]*?<\/h3>/,'          <h3>Tu proyecto, en perspectiva.</h3>');
  s=s.replace('          <p className="estimate-disclaimer">\n            Valores ilustrativos para esta demo; no constituyen una cotización.\n            El alcance, las condiciones del inmueble, los permisos y los\n            materiales definen el presupuesto y calendario reales.\n          </p>', '<p className="estimate-disclaimer">Ejemplo orientativo. El alcance y la visita al inmueble definen una cotización real.</p>');
  s=s.replace('          </fieldset>\n        </div>','          </fieldset>\n          <div className="planning-controls"><button className="text-link" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>Anterior</button><span>{step < 3 ? `Paso ${step + 1} de 3` : "Resumen"}</span><button className="button button-brass" onClick={() => setStep(Math.min(3, step + 1))}>{step === 2 ? "Ver mi resumen" : "Continuar"}<ArrowUpRight size={16} /></button></div>\n        </div>');
  return s;
});
await edit('src/components/WallSimulator.tsx', s => {
  s=s.replace('  Sun,\n','').replace('import { Modal } from "./ui/Modal";','import { Modal } from "./ui/Modal";\nimport { MaterialScene } from "./MaterialScene";');
  s=s.replace('  const [kelvin, setKelvin] = useState(3000);','  const [showBase, setShowBase] = useState(false);').replace('  const [tint, setTint] = useState(18);','  const uploadVersion = useRef(0);');
  s=s.replace(/  const atmosphere = \{[\s\S]*?(?=  const summary =)/,'');
  s=s.replace('\\nLuz: ${kelvin} K','');
  s=s.replace('    const reader = new FileReader();','    const request = ++uploadVersion.current;\n    const reader = new FileReader();');
  s=s.replace('      probe.onload = () => {','      probe.onload = () => {\n        if (request !== uploadVersion.current) return;');
  s=s.replace('                    setUpload(null);','                    uploadVersion.current++;\n                    setUpload(null);\n                    setError("");');
  s=s.replace('            <div className="room-tools">','            <div className="room-tools"><button className="return-catalog" onClick={() => setTab("materiales")}><RotateCcw size={16} />Volver a materiales</button>');
  s=s.replace('              <button onClick={() => addNote()}>','              {upload && <button onClick={() => { uploadVersion.current++; setUpload(null); setError(""); }}><RotateCcw size={16} />Quitar mi foto</button>}\n              <button onClick={() => addNote()}>');
  const start=s.indexOf('            <Image\n              src={image}'); const end=s.indexOf('            <span className="canvas-caption">', start);
  if(start<0||end<0) throw Error('Missing material image block');
  s=s.slice(0,start)+'            {tab === "materiales" ? <MaterialScene material={showBase ? 0 : material} /> : <Image src={image} alt={upload ? "Tu fotografía de referencia, sin alteraciones" : roomName + ": fotografía para tu tablero"} fill unoptimized={!!upload} sizes="(max-width: 760px) 100vw, 60vw" className="object-cover" />}\n'+s.slice(end);
  s=s.replace(': "AMBIENTE DE REFERENCIA"', ': `ESTUDIO DE ACABADOS · ${showBase ? materials[0].name : selected.name}`');
  const a=s.indexOf('          <div className="lighting-row">'), b=s.indexOf('        </div>\n        <aside className="material-panel">',a);
  if(a<0||b<0)throw Error('Missing lighting block');
  s=s.slice(0,a)+`          {tab === "materiales" ? <div className="material-preview-tools"><button className="text-link" aria-pressed={showBase} onClick={() => setShowBase(!showBase)}><RotateCcw size={15} />{showBase ? "Volver a mi acabado" : "Ver cal original"}</button><a href="#comparador" className="text-link">Comparar dos acabados <ArrowUpRight size={15} /></a></div> : <p className="simulation-note">Tu foto se conserva al explorar el catálogo. Puedes quitarla cuando quieras. Las referencias se colocan sobre la foto como un tablero, sin modificar automáticamente tus muros.</p>}
          {tab === "materiales" && <p className="simulation-note">Cuatro estudios visuales del mismo ambiente, creados para comparar acabados. Cada elección cambia la superficie, la veta y las juntas.</p>}
`+s.slice(b);
  s=s.replace('onClick={() => setMaterial(index)}','onClick={() => { setMaterial(index); setShowBase(false); }}');
  s=s.replace('<span style={{ background: item.color }}>','<span className={`sample-swatch sample-${item.id}`} style={{ backgroundColor: item.color }}>');
  s=s.replace(/            <dl>[\s\S]*?            <\/dl>/, '<details className="material-specs"><summary>Usos y cuidados</summary><dl><div><dt>Lo imaginamos en</dt><dd>{selected.use}</dd></div><div><dt>Cómo cuidarlo</dt><dd>{selected.care}</dd></div></dl></details>');
  s=s.replace(/          <label className="tint-label"[\s\S]*?(?=          <button\n            className="button button-outline")/,'');
  // Workspace extras live in a drawer so adding ideas does not extend the landing.
  s=s.replace('<div className="board-workspace">','<details className="board-drawer"><summary>Ideas y mobiliario <span>{notes.length} ideas · {pieces.length} piezas</span><Plus size={18} /></summary><div className="board-workspace">');
  s=s.replace('      <Modal\n        open={zoom}', '      <Modal\n        open={zoom}');
  const boardEnd=s.indexOf('\n      <Modal\n        open={zoom}');
  const chunk=s.slice(0,boardEnd); s=chunk.replace(/        <\/div>\n      \)\}$/,'        </div></details>\n      )}')+s.slice(boardEnd);
  s=s.replace(/          <Image\n            src=\{image\}[\s\S]*?          <div className="material-tint" style=\{temperature\} \/>/,'          {tab === "materiales" ? <MaterialScene material={material} /> : <Image src={image} alt="Vista ampliada de tu referencia" fill unoptimized={!!upload} sizes="90vw" className="object-cover" />}');
  s=s.replace('Visualización conceptual del tono y la luz.','Estudio visual de materiales. La especificación final se confirma con muestras físicas.');
  s=s.replace('{roomName} · {kelvin} K','{roomName} · {selected.name}');
  return s;
});
