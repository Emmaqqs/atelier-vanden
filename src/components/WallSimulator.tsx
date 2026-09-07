"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Download,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import {
  DECOR_OBJECTS,
  PRESET_ROOMS,
  type DecorObject,
} from "@/data/studioData";
import { useViewMode } from "@/context/ViewModeContext";
import { downloadText } from "@/utils/projectPlanning";
import { Modal } from "./ui/Modal";
import { MaterialScene } from "./MaterialScene";

const materials = [
  {
    id: "cal",
    name: "Cal mineral",
    color: "#d9d1bd",
    mood: "Luz suave. Belleza imperfecta.",
    description:
      "Un acabado de matices sutiles y aplicación artesanal. Su textura da profundidad a los muros sin competir con el resto del espacio.",
    care: "Limpieza suave; el sellado se define según el uso.",
    use: "Estancias, dormitorios y áreas de recepción.",
    technical:
      "Acabado mineral a base de cal. Espesor, soporte, sellador y rendimiento según la ficha del fabricante.",
  },
  {
    id: "nogal",
    name: "Nogal natural",
    color: "#694932",
    mood: "La calidez se puede tocar.",
    description:
      "Vetas profundas y tonos cálidos que aportan carácter. Una elección para piezas a medida y muros que conectan todo un ambiente.",
    care: "Paño suave y seco. Evitar humedad y sol directo prolongado.",
    use: "Bibliotecas, despachos, estancias y muros de acento.",
    technical:
      "Chapa o madera de nogal sobre un sistema de soporte definido en proyecto. Acabado, fijación y protección sujetos a especificación.",
  },
  {
    id: "microcemento",
    name: "Microcemento",
    color: "#96958b",
    mood: "Continuidad que deja respirar.",
    description:
      "Una superficie de expresión serena que une visualmente los espacios. Sus variaciones de tono hacen que cada aplicación sea distinta.",
    care: "Productos neutros y mantenimiento del sellador según fabricante.",
    use: "Muros continuos, recepciones y espacios contemporáneos.",
    technical:
      "Revestimiento continuo de bajo espesor. Requiere soporte estable, preparación y un sistema de sellado compatible con el uso.",
  },
  {
    id: "concreto",
    name: "Concreto aparente",
    color: "#686b65",
    mood: "El carácter de lo esencial.",
    description:
      "Una presencia mineral y sobria. Sus tonos neutros dejan que la madera, los textiles y la luz encuentren su propio lugar.",
    care: "Limpieza no abrasiva y protección de la superficie según exposición.",
    use: "Oficinas, áreas de transición y muros protagonistas.",
    technical:
      "Apariencia de concreto mediante panel o acabado. Modulación, juntas, peso y anclajes se resuelven según el sistema seleccionado.",
  },
];
interface Note {
  id: string;
  x: number;
  y: number;
  text: string;
}
interface Piece {
  id: string;
  decor: DecorObject;
  x: number;
  y: number;
  scale: number;
}
interface Props {
  onOpenSchedulerWithDesign?: (summary: {
    roomType: string;
    finishName?: string;
    notesCount: number;
    furnitureCount: number;
  }) => void;
}
export function WallSimulator({ onOpenSchedulerWithDesign }: Props) {
  const { mode } = useViewMode();
  const [tab, setTab] = useState("materiales");
  const [material, setMaterial] = useState(0);
  const [showBase, setShowBase] = useState(false);
  const [room, setRoom] = useState(2);
  const [upload, setUpload] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [category, setCategory] = useState("Todos");
  const [noteText, setNoteText] = useState("");
  const [pendingNote, setPendingNote] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [zoom, setZoom] = useState(false);
  const [dossier, setDossier] = useState(false);
  const uploadVersion = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const selected = materials[material];
  const image = upload || PRESET_ROOMS[room].image;
  const roomName = upload
    ? "Mi espacio"
    : ["Oficina", "Despacho", "Residencia"][room];
  const summary = `ATELIER VANDEN · MI TABLERO DE INSPIRACIÓN\n\nEspacio: ${roomName}\nMaterial: ${selected.name}\n\nIDEAS\n${notes.map((note, i) => `${i + 1}. ${note.text} (${note.x}%, ${note.y}%)`).join("\n") || "Sin anotaciones"}\n\nMOBILIARIO DE REFERENCIA\n${pieces.map((piece) => `• ${piece.decor.name} · ${piece.decor.dimensions}`).join("\n") || "Sin piezas"}\n\nVisualización conceptual. Los tonos, las dimensiones y la iluminación requieren validación en sitio. No es un render ni una especificación constructiva.`;
  const addNote = (position = { x: 50, y: 50 }) => {
    setNoteText("");
    setPendingNote(position);
  };
  const updatePiece = (id: string, change: Partial<Piece>) =>
    setPieces((current) =>
      current.map((piece) =>
        piece.id === id ? { ...piece, ...change } : piece,
      ),
    );
  const uploadImage = (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Elige una imagen JPG, PNG o WebP.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("La imagen debe pesar menos de 8 MB.");
      return;
    }
    const request = ++uploadVersion.current;
    const reader = new FileReader();
    reader.onerror = () =>
      setError("No pudimos leer esta imagen. Inténtalo con otra.");
    reader.onload = () => {
      const value = String(reader.result);
      const probe = new window.Image();
      probe.onerror = () =>
        setError("Este archivo no contiene una imagen válida.");
      probe.onload = () => {
        if (request !== uploadVersion.current) return;
        if (probe.width * probe.height > 40_000_000) {
          setError("Usa una imagen de menos de 40 megapíxeles.");
          return;
        }
        setUpload(value);
        setError("");
      };
      probe.src = value;
    };
    reader.readAsDataURL(file);
  };
  const requestDesign = () => {
    setDossier(false);
    onOpenSchedulerWithDesign?.({
      roomType: roomName,
      finishName: selected.name,
      notesCount: notes.length,
      furnitureCount: pieces.length,
    });
  };
  return (
    <section id="materialoteca" className="materials-section section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 — Materia, luz y sensaciones</p>
          <h2>
            Antes de elegir,
            <br />
            <em>déjate sentir.</em>
          </h2>
        </div>
        <p>
          Explora una paleta de materiales o crea un tablero con una foto de tu
          espacio. Tus ideas, un poco más cerca.
        </p>
      </div>
      <div className="material-toolbar">
        <div
          className="filter-tabs"
          role="group"
          aria-label="Explorador de materiales"
        >
          <button
            aria-pressed={tab === "materiales"}
            onClick={() => setTab("materiales")}
          >
            Explorar materiales
          </button>
          <button
            aria-pressed={tab === "espacio"}
            onClick={() => setTab("espacio")}
          >
            Crear mi ambiente <ArrowUpRight size={15} />
          </button>
        </div>
        <button className="text-link" onClick={() => setDossier(true)}>
          <Download size={16} />
          Mi selección
        </button>
      </div>
      <div className="material-lab">
        <div className="material-visual-column">
          {tab === "espacio" && (
            <div className="room-tools"><button className="return-catalog" onClick={() => setTab("materiales")}><RotateCcw size={16} />Volver a materiales</button>
              <label className="sr-only" htmlFor="room-preset">
                Ambiente de referencia
              </label>
              <select
                id="room-preset"
                value={upload ? "upload" : room}
                onChange={(e) => {
                  if (e.target.value !== "upload") {
                    setRoom(Number(e.target.value));
                    uploadVersion.current++;
                    setUpload(null);
                    setError("");
                  }
                }}
              >
                {upload && <option value="upload">Mi fotografía</option>}
                <option value={2}>Residencia</option>
                <option value={0}>Oficina</option>
                <option value={1}>Despacho</option>
              </select>
              <button onClick={() => fileInput.current?.click()}>
                <Upload size={16} />
                Subir mi foto
              </button>
              {upload && <button onClick={() => { uploadVersion.current++; setUpload(null); setError(""); }}><RotateCcw size={16} />Quitar mi foto</button>}
              <button onClick={() => addNote()}>
                <Plus size={16} />
                Añadir idea
              </button>
              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                tabIndex={-1}
                onChange={(e) => {
                  uploadImage(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
          )}
          {error && (
            <p role="alert" className="upload-error">
              {error}
            </p>
          )}
          <div
            ref={canvas}
            className={`material-canvas ${tab === "espacio" ? "is-board" : ""}`}
          >
            {tab === "materiales" ? <MaterialScene material={showBase ? 0 : material} /> : <Image src={image} alt={upload ? "Tu fotografía de referencia, sin alteraciones" : roomName + ": fotografía para tu tablero"} fill unoptimized={!!upload} sizes="(max-width: 760px) 100vw, 60vw" className="object-cover" />}
            <span className="canvas-caption">
              {tab === "espacio"
                ? "MI TABLERO DE INSPIRACIÓN"
                : `ESTUDIO DE ACABADOS · ${showBase ? materials[0].name : selected.name}`}
            </span>
            <button
              className="canvas-zoom icon-button"
              aria-label="Ampliar ambiente"
              onClick={() => setZoom(true)}
            >
              <Maximize2 size={18} />
            </button>
            {tab === "espacio" && (
              <>
                {notes.map((note, i) => (
                  <button
                    key={note.id}
                    className="board-pin"
                    style={{ left: `${note.x}%`, top: `${note.y}%` }}
                    aria-label={`Idea ${i + 1}: ${note.text}`}
                    title={note.text}
                    onClick={() => {
                      document
                        .getElementById(`note-${note.id}`)
                        ?.scrollIntoView({
                          block: "nearest",
                          behavior: "smooth",
                        });
                      document.getElementById(`note-${note.id}`)?.focus();
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
                {pieces.map((piece) => (
                  <BoardPiece
                    key={piece.id}
                    piece={piece}
                    bounds={canvas}
                    onMove={(change) => updatePiece(piece.id, change)}
                    onRemove={() =>
                      setPieces((current) =>
                        current.filter((item) => item.id !== piece.id),
                      )
                    }
                  />
                ))}
              </>
            )}
          </div>
          {tab === "materiales" ? <div className="material-preview-tools"><button className="text-link" aria-pressed={showBase} onClick={() => setShowBase(!showBase)}><RotateCcw size={15} />{showBase ? "Volver a mi acabado" : "Ver cal original"}</button><a href="#comparador" className="text-link">Comparar dos acabados <ArrowUpRight size={15} /></a></div> : <p className="simulation-note">Tu foto se conserva al explorar el catálogo. Puedes quitarla cuando quieras. Las referencias se colocan sobre la foto como un tablero, sin modificar automáticamente tus muros.</p>}
          {tab === "materiales" && <p className="simulation-note">Cuatro estudios visuales del mismo ambiente, creados para comparar acabados. Cada elección cambia la superficie, la veta y las juntas.</p>}
        </div>
        <aside className="material-panel">
          <p className="eyebrow">La paleta del estudio</p>
          <div
            className="material-swatches"
            role="group"
            aria-label="Selecciona un material"
          >
            {materials.map((item, index) => (
              <button
                key={item.id}
                aria-pressed={material === index}
                onClick={() => { setMaterial(index); setShowBase(false); }}
              >
                <span className={`sample-swatch sample-${item.id}`} style={{ backgroundColor: item.color }}>
                  {material === index && <Check size={19} />}
                </span>
                <small>{item.name}</small>
              </button>
            ))}
          </div>
          <div key={material} className="material-story" aria-live="polite">
            <p className="eyebrow">
              0{material + 1} / {selected.name}
            </p>
            <h3>{selected.mood}</h3>
            <p>
              {mode === "tecnico" ? selected.technical : selected.description}
            </p>
<details className="material-specs"><summary>Usos y cuidados</summary><dl><div><dt>Lo imaginamos en</dt><dd>{selected.use}</dd></div><div><dt>Cómo cuidarlo</dt><dd>{selected.care}</dd></div></dl></details>
          </div>
          <button
            className="button button-outline"
            onClick={() => {
              if (tab === "materiales") setTab("espacio");
              else setDossier(true);
            }}
          >
            {tab === "materiales"
              ? "Probar en mi espacio"
              : "Revisar mi selección"}
            <ArrowUpRight size={17} />
          </button>
        </aside>
      </div>
      {tab === "espacio" && (
        <details className="board-drawer"><summary>Ideas y referencias <span>{notes.length} ideas · {pieces.length} piezas</span><Plus size={18} /></summary><div className="board-workspace">
          <div className="board-shelf">
            <div className="board-heading">
              <h3>Referencias para tu idea</h3>
              <span>Ambientes y materiales · Sin escala real</span>
            </div>
            <div
              className="filter-tabs"
              role="group"
              aria-label="Filtrar piezas"
            >
              {[
                "Todos", "Residencias", "Oficinas", "Materiales",
              ].map((item) => (
                <button
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="decor-shelf">
              {DECOR_OBJECTS.filter(
                (item) => category === "Todos" || item.category === category,
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() =>
                    setPieces((current) => [
                      ...current,
                      {
                        id: crypto.randomUUID(),
                        decor: item,
                        x: 20 + (current.length % 4) * 15,
                        y: 40,
                        scale: 1,
                      },
                    ])
                  }
                >
                  <span>
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                    <Plus size={18} />
                  </span>
                  <strong>{item.name}</strong>
                </button>
              ))}
            </div>
            <p className="simulation-note">
              Arrastra las referencias para componer tu idea. Con teclado:
              enfoca una pieza y usa las flechas para moverla.
            </p>
          </div>
          <div className="board-notes">
            <div className="board-heading">
              <h3>
                Tus ideas <span>{notes.length}</span>
              </h3>
              <button
                className="icon-button"
                aria-label="Añadir una idea"
                onClick={() => addNote()}
              >
                <Plus size={20} />
              </button>
            </div>
            {notes.length === 0 && (
              <p>
                ¿Más luz? ¿Un rincón para leer? Anota lo que te gustaría sentir
                en este espacio.
              </p>
            )}
            {notes.map((note, i) => (
              <div
                className="note-item"
                id={`note-${note.id}`}
                tabIndex={0}
                key={note.id}
              >
                <span>0{i + 1}</span>
                <p>{note.text}</p>
                <button
                  className="icon-button"
                  aria-label={`Eliminar idea ${i + 1}`}
                  onClick={() =>
                    setNotes((current) =>
                      current.filter((item) => item.id !== note.id),
                    )
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <button
              className="text-link"
              disabled={!notes.length && !pieces.length}
              onClick={() => {
                setNotes([]);
                setPieces([]);
              }}
            >
              <RotateCcw size={15} />
              Vaciar tablero
            </button>
          </div>
        </div></details>
      )}
      <Modal
        open={zoom}
        onClose={() => setZoom(false)}
        title={`${roomName} · ${selected.name}`}
        className="project-modal"
      >
        <div className="zoomed-room">
          {tab === "materiales" ? <MaterialScene material={material} /> : <Image src={image} alt="Vista ampliada de tu referencia" fill unoptimized={!!upload} sizes="90vw" className="object-cover" />}
        </div>
        <p className="simulation-note">
          Estudio visual de materiales. La especificación final se confirma con muestras físicas.
        </p>
      </Modal>
      <Modal
        open={!!pendingNote}
        onClose={() => setPendingNote(null)}
        title="Una idea para este espacio."
      >
        <form
          className="consultation-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!pendingNote || !noteText.trim()) return;
            setNotes((current) => [
              ...current,
              {
                id: crypto.randomUUID(),
                ...pendingNote,
                text: noteText.trim(),
              },
            ]);
            setPendingNote(null);
          }}
        >
          <label>
            ¿Qué te gustaría cambiar?
            <textarea
              required
              maxLength={300}
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Me gustaría una biblioteca con iluminación cálida…"
            />
          </label>
          <div className="form-grid">
            <label>
              Posición horizontal
              <input
                type="range"
                min={10}
                max={90}
                value={pendingNote?.x || 50}
                onChange={(e) =>
                  setPendingNote((current) =>
                    current
                      ? { ...current, x: Number(e.target.value) }
                      : current,
                  )
                }
              />
            </label>
            <label>
              Posición vertical
              <input
                type="range"
                min={10}
                max={85}
                value={pendingNote?.y || 50}
                onChange={(e) =>
                  setPendingNote((current) =>
                    current
                      ? { ...current, y: Number(e.target.value) }
                      : current,
                  )
                }
              />
            </label>
          </div>
          <button className="button button-brass" type="submit">
            Guardar idea <Plus size={18} />
          </button>
        </form>
      </Modal>
      <Modal
        open={dossier}
        onClose={() => setDossier(false)}
        title="Tu selección, con intención."
        className="dossier-modal"
      >
        <div
          className="dossier-swatch"
          style={{ background: selected.color }}
        />
        <p className="eyebrow">
          {roomName} · {selected.name}
        </p>
        <h3>{selected.name}</h3>
        <p>{selected.description}</p>
        <h4>Ideas para mi espacio</h4>
        <ul>
          {notes.length ? (
            notes.map((note) => <li key={note.id}>{note.text}</li>)
          ) : (
            <li>Aún no has añadido anotaciones.</li>
          )}
        </ul>
        <h4>Referencias para mi espacio</h4>
        <ul>
          {pieces.length ? (
            pieces.map((piece) => (
              <li key={piece.id}>
                {piece.decor.name} · {piece.decor.dimensions}
              </li>
            ))
          ) : (
            <li>Aún no has añadido piezas.</li>
          )}
        </ul>
        <p className="simulation-note">
          Selección conceptual. Las especificaciones se definen al desarrollar
          el proyecto.
        </p>
        <div className="modal-footer">
          <button
            className="text-link"
            onClick={() => downloadText("mi-ambiente-vanden.txt", summary)}
          >
            <Download size={16} />
            Guardar resumen
          </button>
          <button className="text-link" onClick={() => window.print()}>
            Imprimir / PDF
          </button>
          <button className="button button-brass" onClick={requestDesign}>
            Conversar sobre mi idea <ArrowUpRight size={16} />
          </button>
        </div>
      </Modal>
    </section>
  );
}
function BoardPiece({
  piece,
  bounds,
  onMove,
  onRemove,
}: {
  piece: Piece;
  bounds: React.RefObject<HTMLDivElement | null>;
  onMove: (change: Partial<Piece>) => void;
  onRemove: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const clamp = (value: number) => Math.min(82, Math.max(2, value));
  const keyboard = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    const delta = moves[e.key];
    if (delta) {
      e.preventDefault();
      onMove({
        x: clamp(piece.x + delta[0] * (e.shiftKey ? 5 : 1)),
        y: clamp(piece.y + delta[1] * (e.shiftKey ? 5 : 1)),
      });
    }
  };
  return (
    <motion.div
      className="board-piece"
      drag
      dragConstraints={bounds}
      dragMomentum={false}
      dragElastic={0}
      onDragEnd={(_, info) => {
        const rect = bounds.current?.getBoundingClientRect();
        if (rect)
          onMove({
            x: clamp(piece.x + (info.offset.x / rect.width) * 100),
            y: clamp(piece.y + (info.offset.y / rect.height) * 100),
          });
        x.set(0);
        y.set(0);
      }}
      style={{
        left: `${piece.x}%`,
        top: `${piece.y}%`,
        x,
        y,
        width: `${Math.round(19 * piece.scale)}%`,
      }}
      tabIndex={0}
      role="group"
      aria-label={`${piece.decor.name}, usa las flechas para mover`}
      onKeyDown={keyboard}
    >
      <div className="board-piece-image">
        <Image
          src={piece.decor.imageUrl}
          alt={piece.decor.name}
          fill
          sizes="200px"
          className="object-cover"
          draggable={false}
        />
      </div>
      <div
        className="board-piece-controls"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          aria-label={`Reducir ${piece.decor.name}`}
          onClick={() => onMove({ scale: Math.max(0.6, piece.scale - 0.1) })}
        >
          <Minus size={14} />
        </button>
        <button
          aria-label={`Ampliar ${piece.decor.name}`}
          onClick={() => onMove({ scale: Math.min(1.6, piece.scale + 0.1) })}
        >
          <Plus size={14} />
        </button>
        <button aria-label={`Eliminar ${piece.decor.name}`} onClick={onRemove}>
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}
