/** Preguntas frecuentes: se ven en la portada, van en los datos estructurados y en llms.txt. */
export const FAQ = [
  {
    q: "¿Qué es AG Lab?",
    a: "AG Lab es una comunidad de inteligencia artificial en español, creada por Andrés Gómez, para aprender a usar la IA en el trabajo, los negocios y la creación de contenido.",
  },
  {
    q: "¿Cuánto cuesta entrar a la comunidad?",
    a: "Crear la cuenta es gratis. Con ella publicas, preguntas, haces los cursos gratuitos y descargas los archivos de las guías.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "No. Las guías van paso a paso, en lenguaje sencillo, y hay un curso de IA desde cero para quien nunca la ha usado.",
  },
  {
    q: "¿Qué encuentro dentro?",
    a: "Prompts listos para copiar, guías, plantillas, apps y automatizaciones, cursos, una noticia de IA al día, eventos y un chat para preguntar a otros miembros.",
  },
  {
    q: "¿En qué idiomas está?",
    a: "La comunidad es en español. Los recursos también se pueden leer en inglés y portugués, y el chat tiene salas para esos idiomas.",
  },
];

export const faqJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
