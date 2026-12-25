// Promociones de la clínica (flyers / imágenes).
//
// Cómo añadir/editar:
// 1. Sube cada imagen a /public/images/promos/v2/ (formato .webp recomendado).
//    Las imágenes están horneadas a 4:5 (1080x1350) para que llenen la card
//    sin recortarse; si subes una nueva con otra proporción, hornéala a 4:5.
// 2. Añade o edita una entrada por promoción aquí abajo.
// 3. Borra las entradas que no uses — la sección se oculta sola si queda vacía.
//
// `alt` es obligatorio y describe el flyer (SEO + accesibilidad).
// `price` es el precio que muestra el flyer (string, p.ej. "$99"); usa null si
// el flyer no muestra un precio fijo. El precio vive en la imagen; aquí es solo
// un dato para la UI de texto.
// `includes` lista lo que incluye la promoción (extraído del flyer).
// Los campos `*En` son la variante en inglés; si faltan, se usa el español.

export type Promotion = {
  id: string;
  image: string;
  alt: string;
  altEn?: string;
  title: string;
  titleEn?: string;
  price?: string | null;
  description?: string;
  descriptionEn?: string;
  includes?: string[];
  includesEn?: string[];
  /** Último día de la promo (AAAA-MM-DD, hora de Houston). Pasado ese día deja de mostrarse en el próximo build. */
  validUntil?: string;
  /** Botón de WhatsApp del diálogo: número E.164 sin "+", texto prellenado y etiqueta del botón. */
  whatsapp?: { number: string; text: string; label: string; labelEn: string };
};

const ALL_PROMOS: Promotion[] = [
  {
    id: "chequeos-buen-ano",
    image: "/images/promos/v2/chequeos-buen-ano.webp",
    alt: "Promoción de año nuevo en Clínica Hispana Cruz 4: 2 chequeos en familia por $179, Mujer al Día $149 y Hombre al Día $99, con consulta y análisis de sangre y orina",
    altEn: "New Year promotion at Clínica Hispana Cruz 4: 2 family checkups for $179, Women's Checkup $149 and Men's Checkup $99, with consultation plus blood and urine tests",
    title: "Chequeos en Familia: 2 por $179",
    titleEn: "Family Checkups: 2 for $179",
    price: "$179",
    description:
      "En Beechnut St recibimos el 2027 con chequeos de a dos: por $179 se revisan dos adultos, y a cada uno le toca consulta, análisis de sangre y de orina. Si vienes por tu cuenta, Mujer al Día cuesta $149 y Hombre al Día $99. Manda «SALUD» a nuestro WhatsApp. La promoción cierra el 15 de enero de 2027, es para adultos y depende de la disponibilidad.",
    descriptionEn:
      "On Beechnut St we welcome 2027 with checkups for two: $179 covers two adults, and each gets a consultation plus blood and urine tests. Coming on your own? Women's Checkup is $149 and Men's Checkup is $99. Send \"SALUD\" to our WhatsApp. The promotion ends January 15, 2027, is for adults and depends on availability.",
    includes: [
      "En familia, 2 adultos por $179: consulta y análisis de sangre y orina para cada uno",
      "Mujer al Día $149: consulta, análisis de sangre y orina; Papanicolaou si está indicado",
      "Hombre al Día $99: consulta y análisis de sangre y orina",
      "Válido hasta el 15 de enero de 2027",
    ],
    includesEn: [
      "Family, 2 adults for $179: consultation plus blood and urine tests for each",
      "Women's Checkup $149: consultation, blood and urine tests; Pap smear when indicated",
      "Men's Checkup $99: consultation plus blood and urine tests",
      "Valid through January 15, 2027",
    ],
    validUntil: "2027-01-15",
    whatsapp: {
      number: "12817412157",
      text: "SALUD",
      label: "Escríbenos «SALUD» por WhatsApp",
      labelEn: "Message us \"SALUD\" on WhatsApp",
    },
  },
  {
    id: "salud-mamaria",
    image: "/images/promos/v2/promo-18.webp",
    alt: "Promoción de evaluación integral de salud mamaria por $175 con ultrasonido mamario bilateral, examen general de sangre y consulta médica gratis en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Comprehensive breast health evaluation promotion for $175 with bilateral breast ultrasound, general blood test and free medical consultation at Clínica Hispana Cruz 4, Houston TX",
    title: "Evaluación integral de salud mamaria",
    titleEn: "Comprehensive breast health evaluation",
    price: "$175",
    description:
      "¿Hace cuánto no revisas tus senos? Ultrasonido mamario bilateral, examen general de sangre y consulta médica gratis. Precio regular $350, ahora por solo $175.",
    descriptionEn:
      "How long since your last breast check? Bilateral breast ultrasound, general blood test and a free medical consultation. Regular price $350, now only $175.",
    includes: [
      "Ultrasonido mamario bilateral",
      "Examen general de sangre",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Bilateral breast ultrasound",
      "General blood test",
      "Free medical consultation",
    ],
  },
  {
    id: "examen-testosterona",
    image: "/images/promos/v2/promo-12.webp",
    alt: "Promoción de examen de testosterona por $79 con examen de orina y consulta médica gratis en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Testosterone test promotion for $79 with urine test and free medical consultation at Clínica Hispana Cruz 4, Houston TX",
    title: "Revisa tu testosterona",
    titleEn: "Testosterone check",
    price: "$79",
    description:
      "¿Cansado o con menos energía? Examen de testosterona y de orina con consulta médica gratis. Precio regular $220, ahora por solo $79.",
    descriptionEn:
      "Tired or low on energy? Testosterone and urine tests with a free medical consultation. Regular price $220, now only $79.",
    includes: [
      "Examen de testosterona",
      "Examen de orina",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Testosterone test",
      "Urine test",
      "Free medical consultation",
    ],
  },
  {
    id: "chequeo-prostata",
    image: "/images/promos/v2/promo-14.webp",
    alt: "Promoción de chequeo completo de próstata por $149 con PSA, ultrasonido prostático y examen de orina en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Complete prostate checkup promotion for $149 with PSA, prostate ultrasound and urine test at Clínica Hispana Cruz 4, Houston TX",
    title: "Chequeo completo de próstata",
    titleEn: "Complete prostate checkup",
    price: "$149",
    description:
      "Chequea tu salud hoy y gana tranquilidad: PSA en sangre, ultrasonido prostático y examen de orina con consulta gratis. Precio regular $300, ahora por $149.",
    descriptionEn:
      "Check your health today and gain peace of mind: blood PSA, prostate ultrasound and urine test with a free consultation. Regular price $300, now $149.",
    includes: [
      "Examen de PSA (próstata) en sangre",
      "Ultrasonido prostático",
      "Examen de orina",
      "Consulta gratis",
    ],
    includesEn: [
      "Blood PSA (prostate) test",
      "Prostate ultrasound",
      "Urine test",
      "Free consultation",
    ],
  },
  {
    id: "chequeo-mujer-ultrasonido",
    image: "/images/promos/v2/promo-15.webp",
    alt: "Promoción de chequeo completo de la mujer por $179 con ultrasonido pélvico, Papanicolaou y examen de orina en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Complete women's checkup promotion for $179 with pelvic ultrasound, Pap smear and urine test at Clínica Hispana Cruz 4, Houston TX",
    title: "Chequeo de la mujer con ultrasonido",
    titleEn: "Women's checkup with ultrasound",
    price: "$179",
    description:
      "¿Hace cuánto no revisas tu salud femenina? Ultrasonido pélvico, Papanicolaou y examen de orina con consulta médica gratis. Precio regular $300, por solo $179.",
    descriptionEn:
      "How long since you last checked your feminine health? Pelvic ultrasound, Pap smear and urine test with a free medical consultation. Regular price $300, just $179.",
    includes: [
      "Ultrasonido pélvico",
      "Examen de Papanicolaou",
      "Examen de orina",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Pelvic ultrasound",
      "Pap smear",
      "Urine test",
      "Free medical consultation",
    ],
  },
  {
    id: "testosterona-baja",
    image: "/images/promos/v2/promo-16.webp",
    alt: "Señales de testosterona baja como cansancio, menos deseo sexual y aumento de barriga, información de Clínica Hispana Cruz 4, Houston TX",
    altEn: "Signs of low testosterone such as tiredness, less sexual desire and belly gain, information from Clínica Hispana Cruz 4, Houston TX",
    title: "Señales de testosterona baja",
    titleEn: "Signs of low testosterone",
    price: null,
    description:
      "¿Cansancio, menos deseo sexual y aumento de barriga? No siempre es la edad: podría ser testosterona baja. Un examen de sangre puede medir tus niveles.",
    descriptionEn:
      "Tiredness, less sexual desire and belly gain? It's not always your age: it could be low testosterone. A blood test can measure your levels.",
    includes: [
      "Cansancio constante",
      "Menos deseo sexual",
      "Aumento de barriga",
      "Pérdida de fuerza o molestias musculares",
    ],
    includesEn: [
      "Constant tiredness",
      "Less sexual desire",
      "Belly gain",
      "Loss of strength or muscle discomfort",
    ],
  },
  {
    id: "salud-prostata",
    image: "/images/promos/v2/promo-17.webp",
    alt: "Señales de alerta de próstata agrandada como chorro débil y levantarse de noche a orinar, información de Clínica Hispana Cruz 4, Houston TX",
    altEn: "Enlarged prostate warning signs such as a weak stream and getting up at night to urinate, information from Clínica Hispana Cruz 4, Houston TX",
    title: "Señales de alerta de la próstata",
    titleEn: "Prostate warning signs",
    price: null,
    description:
      "Si el baño te despierta más de una vez cada noche, puede que tu próstata esté pidiendo una revisión. Pasa con más frecuencia después de los 40.",
    descriptionEn:
      "If the bathroom wakes you more than once a night, your prostate may be asking for a check. It happens more often after 40.",
    includes: [
      "Chorro débil",
      "Dificultad para empezar a orinar",
      "Orinar varias veces de noche",
      "Hombres mayores de 40: presta atención",
    ],
    includesEn: [
      "Weak stream",
      "Difficulty starting to urinate",
      "Urinating several times at night",
      "Men over 40: pay attention",
    ],
  },
  {
    id: "salud-intima-femenina",
    image: "/images/promos/v2/promo-1.webp",
    alt: "Promoción de salud íntima femenina por $69 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Women's intimate health promotion for $69 at Clínica Hispana Cruz 4, Houston TX",
    title: "Salud íntima femenina",
    titleEn: "Women's intimate health",
    price: "$69",
    description:
      "¿Flujo, picazón o mal olor? Cultivo íntimo, consulta médica y examen de orina por solo $69.",
    descriptionEn:
      "Discharge, itching or odor? Intimate culture, medical consultation and urine test for just $69.",
    includes: [
      "Cultivo íntimo",
      "Consulta médica",
      "Examen de orina gratis",
      "Atención en español",
    ],
    includesEn: [
      "Intimate culture test",
      "Medical consultation",
      "Free urine test",
      "Service in Spanish",
    ],
  },
  {
    id: "chequeo-completo-salud",
    image: "/images/promos/v2/promo-2b.webp",
    alt: "Promoción de chequeo general completo por $99 (valor regular $250) en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Complete general check-up promotion for $99 (regular value $250) at Clínica Hispana Cruz 4, Houston TX",
    title: "Chequeo general completo",
    titleEn: "Complete general check-up",
    price: "$99",
    description:
      "Examen general de sangre, A1C y examen de orina con consulta médica gratis. Valor regular $250, por solo $99.",
    descriptionEn:
      "General blood panel, A1C and urinalysis with a free medical consultation. Regular value $250, for just $99.",
    includes: [
      "Examen general de sangre",
      "A1C (hemoglobina glicosilada)",
      "Examen general de orina",
      "Consulta médica gratis",
    ],
    includesEn: [
      "General blood panel",
      "A1C (glycated hemoglobin)",
      "General urinalysis",
      "Free medical consultation",
    ],
  },
  {
    id: "general-sangre-b12",
    image: "/images/promos/v2/promo-3.webp",
    alt: "Promoción de examen general de sangre más Vitamina B12 por $99 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "General blood panel plus Vitamin B12 promotion for $99 at Clínica Hispana Cruz 4, Houston TX",
    title: "General de sangre + Vitamina B12",
    titleEn: "Blood panel + Vitamin B12",
    price: "$99",
    description:
      "Examen general de sangre más inyección de Vitamina B12 por solo $99. Más energía y bienestar.",
    descriptionEn:
      "General blood panel plus a Vitamin B12 injection for just $99. More energy and wellness.",
    includes: [
      "Examen general de sangre completo",
      "Inyección de vitamina B12",
      "Apoyo a tu energía y bienestar",
      "Atención en español",
    ],
    includesEn: [
      "Complete general blood panel",
      "Vitamin B12 injection",
      "Support for your energy and wellness",
      "Service in Spanish",
    ],
  },
  {
    id: "chequeo-familiar",
    image: "/images/promos/v2/promo-4.webp",
    alt: "Promoción de chequeo médico para adultos y niños en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Medical check-up promotion for adults and children at Clínica Hispana Cruz 4, Houston TX",
    title: "Chequeo para adultos y niños",
    titleEn: "Check-up for adults and kids",
    price: null,
    description:
      "Examen de orina y glucosa gratis, más chequeo médico general a bajo costo para toda la familia.",
    descriptionEn:
      "Free urine and glucose tests, plus a low-cost general medical check-up for the whole family.",
    includes: [
      "Examen de orina gratis",
      "Examen de glucosa gratis",
      "Chequeo médico general a bajo costo",
      "Para adultos y niños",
    ],
    includesEn: [
      "Free urine test",
      "Free glucose test",
      "Low-cost general medical check-up",
      "For adults and children",
    ],
  },
  {
    id: "perfil-hormonal-hombres",
    image: "/images/promos/v2/promo-5.webp",
    alt: "Promoción de perfil hormonal masculino por $200 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Men's hormone panel promotion for $200 at Clínica Hispana Cruz 4, Houston TX",
    title: "Perfil hormonal para hombres",
    titleEn: "Men's hormone panel",
    price: "$200",
    description:
      "Evalúa tu salud hormonal: testosterona, energía y vitalidad. Perfil hormonal masculino por $200.",
    descriptionEn:
      "Evaluate your hormonal health: testosterone, energy and vitality. Men's hormone panel for $200.",
    includes: [
      "Niveles de testosterona",
      "Fertilidad, energía y vitalidad",
      "Masa muscular y desequilibrios hormonales",
      "Exámenes confiables y resultados precisos",
    ],
    includesEn: [
      "Testosterone levels",
      "Fertility, energy and vitality",
      "Muscle mass and hormonal imbalances",
      "Reliable tests and accurate results",
    ],
  },
  {
    id: "perfil-hormonal-mujeres",
    image: "/images/promos/v2/promo-6.webp",
    alt: "Promoción de perfil hormonal femenino por $250 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Women's hormone panel promotion for $250 at Clínica Hispana Cruz 4, Houston TX",
    title: "Perfil hormonal para mujeres",
    titleEn: "Women's hormone panel",
    price: "$250",
    description:
      "Evalúa desequilibrios hormonales, menopausia y tiroides. Perfil hormonal femenino por $250.",
    descriptionEn:
      "Evaluate hormonal imbalances, menopause and thyroid. Women's hormone panel for $250.",
    includes: [
      "Desequilibrios hormonales",
      "Problemas menstruales y menopausia",
      "Fertilidad y tiroides",
      "Exámenes confiables y atención profesional",
    ],
    includesEn: [
      "Hormonal imbalances",
      "Menstrual issues and menopause",
      "Fertility and thyroid",
      "Reliable tests and professional care",
    ],
  },
  {
    id: "solo-vitaminas",
    image: "/images/promos/v2/promo-7.webp",
    alt: "Promoción solo vitaminas con consulta y examen de orina por $99 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Vitamins-only promotion with consultation and urine test for $99 at Clínica Hispana Cruz 4, Houston TX",
    title: "Promoción solo vitaminas",
    titleEn: "Vitamins-only promo",
    price: "$99",
    description:
      "Consulta médica general y examen de orina incluidos por solo $99. Para tu bienestar y energía.",
    descriptionEn:
      "General medical consultation and urine test included for just $99. For your wellness and energy.",
    includes: [
      "Consulta médica general (evaluación completa)",
      "Examen de orina (EGO)",
      "Vitaminas B12, C, D y B6",
      "Para tu bienestar y energía",
    ],
    includesEn: [
      "General medical consultation (full evaluation)",
      "Urine test (urinalysis)",
      "Vitamins B12, C, D and B6",
      "For your wellness and energy",
    ],
  },
  {
    id: "diagnostico-ets",
    image: "/images/promos/v2/promo-8.webp",
    alt: "Promoción de diagnóstico completo de enfermedades de transmisión sexual por $250 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Complete sexually transmitted disease screening promotion for $250 at Clínica Hispana Cruz 4, Houston TX",
    title: "Diagnóstico completo de ETS",
    titleEn: "Complete STD screening",
    price: "$250",
    description:
      "Despeja tus dudas y hazte la prueba. Diagnóstico completo de enfermedades de transmisión sexual por $250.",
    descriptionEn:
      "Clear your doubts and get tested. Complete sexually transmitted disease screening for $250.",
    includes: [
      "Diagnóstico completo de ETS",
      "Resultados confidenciales",
      "Atención profesional en español",
    ],
    includesEn: [
      "Complete STD screening",
      "Confidential results",
      "Professional care in Spanish",
    ],
  },
  {
    id: "chequeo-completo-mujer",
    image: "/images/promos/v2/promo-9.webp",
    alt: "Promoción de chequeo completo de la mujer con Papanicolaou por $79 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Complete women's check-up with Pap smear promotion for $79 at Clínica Hispana Cruz 4, Houston TX",
    title: "Chequeo completo de la mujer",
    titleEn: "Complete women's check-up",
    price: "$79",
    description:
      "Examen de Papanicolaou, consulta ginecológica y orden de mamografía por solo $79.",
    descriptionEn:
      "Pap smear, gynecological consultation and mammogram order for just $79.",
    includes: [
      "Examen de Papanicolaou",
      "Consulta ginecológica",
      "Orden de mamografía",
    ],
    includesEn: [
      "Pap smear",
      "Gynecological consultation",
      "Mammogram order",
    ],
  },
  {
    id: "examen-completo-hombres",
    image: "/images/promos/v2/promo-10.webp",
    alt: "Promoción de examen completo para hombres por $89 en Clínica Hispana Cruz 4, Houston TX",
    altEn: "Complete men's exam promotion for $89 at Clínica Hispana Cruz 4, Houston TX",
    title: "Examen completo para hombres",
    titleEn: "Complete men's exam",
    price: "$89",
    description:
      "Examen de orina, próstata y testosterona por $89, con consulta médica gratis incluida.",
    descriptionEn:
      "Urine, prostate and testosterone tests for $89, with a free medical consultation included.",
    includes: [
      "Examen de orina",
      "Examen de próstata (prevención)",
      "Examen de testosterona",
      "Consulta médica gratis",
    ],
    includesEn: [
      "Urine test",
      "Prostate exam (prevention)",
      "Testosterone test",
      "Free medical consultation",
    ],
  },
  {
    id: "vitamina-b12-6-dosis",
    image: "/images/promos/v2/promo-11.webp",
    alt: "Promoción de 6 dosis de Vitamina B12 por $150 con 50% de descuento en Clínica Hispana Cruz 4, Houston TX",
    altEn: "6 doses of Vitamin B12 for $150 with 50% off at Clínica Hispana Cruz 4, Houston TX",
    title: "6 dosis de Vitamina B12",
    titleEn: "6 doses of Vitamin B12",
    price: "$150",
    description:
      "50% de descuento: 6 dosis de Vitamina B12 por solo $150 (antes $300), con consulta médica gratis.",
    descriptionEn:
      "50% off: 6 doses of Vitamin B12 for just $150 (was $300), with a free medical consultation.",
    includes: [
      "6 dosis de vitamina B12",
      "Consulta médica gratis incluida",
      "Más energía y refuerzo inmunológico",
      "Combate el cansancio y la fatiga",
    ],
    includesEn: [
      "6 doses of Vitamin B12",
      "Free medical consultation included",
      "More energy and immune support",
      "Fights tiredness and fatigue",
    ],
  },
];

// Las promos con fecha de fin dejan de salir al día siguiente (hora de Houston), en el próximo build.
const HOY_HOUSTON = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
export const PROMOS: Promotion[] = ALL_PROMOS.filter((p) => !p.validUntil || p.validUntil >= HOY_HOUSTON);
