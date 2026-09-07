"use client";
import { Plus } from "lucide-react";
const questions = [
  [
    "¿Por dónde empezamos?",
    "Con una conversación sobre tu espacio y tus prioridades. Revisamos cómo lo usas, qué quieres cambiar y qué alcance tiene sentido antes de desarrollar una propuesta.",
  ],
  [
    "¿Pueden encargarse del diseño y de la obra?",
    "La propuesta contempla acompañamiento integral: concepto, distribución, materiales, mobiliario y coordinación de ejecución. Los servicios y responsables se definen por escrito para cada proyecto.",
  ],
  [
    "¿También trabajan oficinas pequeñas o una sola habitación?",
    "Sí. El diseño puede abarcar una estancia, un despacho o un inmueble completo. Lo importante es definir una intervención coherente con tus necesidades y el espacio disponible.",
  ],
  [
    "¿Cómo se define el presupuesto?",
    "Después de conocer el inmueble, las prioridades y los materiales. El planificador de esta demo muestra valores ilustrativos; una cotización real requiere revisar el alcance, las partidas, los impuestos y las condiciones del sitio.",
  ],
  [
    "¿Qué pasa con los permisos y la administración del edificio?",
    "Antes de intervenir se revisan las autorizaciones aplicables, los horarios de trabajo y las reglas del inmueble. Las gestiones necesarias y sus responsables se incluyen en el alcance acordado.",
  ],
  [
    "¿Puedo seguir usando el espacio durante la obra?",
    "Depende del tipo de intervención. En algunos casos se puede trabajar por etapas; en otros, conviene desocupar temporalmente. Esa decisión se toma al planear la obra para cuidar tu comodidad y la seguridad.",
  ],
  [
    "¿Qué ocurre después de la entrega?",
    "Se revisa el espacio contigo y se documentan los cuidados de los materiales y los pendientes, si los hay. Las garantías y el seguimiento se especifican en el contrato de cada proyecto.",
  ],
];
export function ManifestoAndFaq() {
  return (
    <section id="manifiesto" className="faq-section section-shell">
      <div>
        <p className="eyebrow">07 — Con toda claridad</p>
        <h2>
          Antes de empezar,
          <br />
          <em>hablemos claro.</em>
        </h2>
        <p>Un proceso bien explicado también es parte de un buen diseño.</p>
      </div>
      <div className="faq-list">
        {questions.map(([q, a], i) => (
          <details key={q} name="studio-faq">
            <summary>
              <span className="faq-index">0{i + 1}</span>
              <h3>{q}</h3>
              <Plus size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
