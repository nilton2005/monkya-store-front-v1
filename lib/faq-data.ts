export interface FAQData {
  title: string;
  subtitle: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export const faqData: FAQData = {
  title: "Preguntas frecuentes",
  subtitle: "Materiales, producción, pedidos individuales y lotes para equipos.",
  items: [
    {
      question: "¿Qué material usan en sus prendas?",
      answer:
        "Los polos de la tienda son de algodón 100 % en hilo 20/1: una tela con cuerpo, firme, que mantiene la forma lavado tras lavado, con teñido reactivo y acabado antipilling. Es la tela estándar de nuestros polos elegantes, de negocios y casuales. Cada prenda lleva nuestra etiqueta de origen tejida en el cuello.",
    },
    {
      question: "¿Qué técnicas de personalización aplican sobre el algodón?",
      answer:
        "Aplicamos técnicas de estampado textil de alta definición y acabados compatibles con fibras naturales de algodón, logrando colores firmes y bordes nítidos que resisten los lavados sin acartonar la prenda.",
    },
    {
      question: "¿Cómo funciona el diseñador con IA?",
      answer:
        "En el diseñador describes tu idea, estilo o referencia visual y generamos una propuesta original lista para estampar sobre tu polo o polera. Puedes ajustar posición y tamaño antes de agregarla al carrito.",
    },
    {
      question: "¿Qué prendas ofrecen actualmente?",
      answer:
        "En la tienda online encontrarás polos y poleras con diseños propios para la comunidad tech, además de personalización con IA. Para startups y equipos armamos packs a medida (Onboarding, Eventos e Inversionistas) que pueden incluir polos, poleras, gorras y welcome kits.",
    },
    {
      question: "¿Cuánto tarda la producción?",
      answer:
        "Para pedidos individuales de tienda o diseñador IA, la producción toma de 3 a 5 días hábiles desde la confirmación. En lotes para startups o eventos definimos el cronograma exacto al cotizar según volumen y acabados.",
    },
    {
      question: "¿Dónde entregan pedidos individuales y lotes para empresas?",
      answer:
        "Las compras individuales del catálogo se entregan actualmente en Arequipa. Para pedidos corporativos, startups y eventos tech atendemos proyectos en Perú y Chile; escríbenos por WhatsApp al +51 930 913 160 para coordinar muestra y envío.",
    },
    {
      question: "¿Cómo pido una muestra gratis para mi startup o evento?",
      answer:
        "Escríbenos directamente por WhatsApp o agenda una llamada breve de 15 minutos. Revisamos la identidad de tu marca, el uso del merch (onboarding, conferencia o reunión clave) y coordinamos tu muestra.",
    },
    {
      question: "¿Cómo debo cuidar mi polo o polera?",
      answer:
        "Recomendamos lavar la prenda al revés con agua fría, usar detergente suave sin cloro y secar a la sombra. Si planchas, hazlo por el reverso a temperatura media evitando calor directo sobre el estampado.",
    },
  ],
};
