// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { doc, setDoc, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAjPR2qlBqzHfIbZWMN64wEf9XCxI51VRQ",
  authDomain: "resumo-15caf.firebaseapp.com",
  projectId: "resumo-15caf",
  storageBucket: "resumo-15caf.firebasestorage.app",
  messagingSenderId: "501908314310",
  appId: "1:501908314310:web:8db7224dc847ee32c21fc7",
  measurementId: "G-QK1P9CCYZD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

const listaResumenes = [
    {
        id: 1,
        title: "Administracion (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/administracion.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Administracion_Modulos_1_y_2.pdf",
        contenido: {
            "Módulo 1": ["La administración", "Evolución del pensamiento administrativo", "El rol del gerente en la empresa", "La administración y la responsabilidad social"],
            "Módulo 2": ["La toma de decisiones", "La toma de decisiones gerenciales", "El proceso administrativo: planificación", "Planificación estratégica"]
        }
    },
    {
        id: 2,
        title: "Administracion (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/administracion.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Administracion_Modulos_3_y_4.pdf",
        contenido: {
            "Módulo 3": ["Control", "Organización", "Estructuras organizacionales contemporáneas", "Autoridad"],
            "Módulo 4": ["Dirección: grupos y equipos", "Motivación", "Liderazgo", "Comunicación"]
        }
    },
    {
        id: 3,
        title: "Ser estudiante universitario",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/serestudianteuniversitario.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Ser_Estudiante_Universitario_L1_a_L4.pdf",
        contenido: {
            "Lectura 1": ["El propósito individual", "Qué significa ser estudiante universitario", "Planificación del estudio: metas y agenda"],
            "Lectura 2": ["Autoconocimiento", "Modelos mentales y el no saber", "Modelo VAK"],
            "Lectura 3": ["Técnicas de estudio eficientes", "Emociones, supuestos y juicios", "Gestión del estrés"],
            "Lectura 4": ["Ecosistemas de bienestar", "Modelo PERMA", "Monitorear el aprendizaje"]
        }
    },
    {
        id: 4,
        title: "Politicas publicas (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/politicaspublicas.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Politicas_Publicas_Modulos_1_y_2.pdf",
        contenido: {
            "Módulo 1": ["Producción de políticas públicas", "Componentes de un proyecto", "Matriz de Marco Lógico (MML)", "Factores de incidencia en los proyectos"],
            "Módulo 2": ["La implementación, un hecho paradójico", "Perspectivas de análisis de la implementación", "Comunicación política y gubernamental", "Comunicación gubernamental efectiva"]
        }
    },
    {
        id: 5,
        title: "Politicas publicas (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/politicaspublicas.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Politicas_Publicas_Modulos_3_y_4.pdf",
        contenido: {
            "Módulo 3": ["Monitoreo y evaluación", "Propósitos de la evaluación", "Criterios de evaluación", "Tipos de evaluación"],
            "Módulo 4": ["Transparencia, colaboración y participación", "Innovación en el sector público", "Open data, open action y participación 2.0", "Gobierno abierto como vínculo entre Estado y sociedad"]
        }
    },
    {
        id: 6,
        title: "Tecnologia, humanidades y modelos globales",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/tecnologiashumanidades.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Tecnologia_Humanidades_Modelos_Globales_M3_y_M4.pdf",
        contenido: {
            "Módulo 3": ["Complejidad de las nuevas sociedades", "Empresas sociales y de triple impacto", "Mundos VICA", "Cambios en el mundo del trabajo"],
            "Módulo 4": ["Humanismo y disrupción tecnológica", "Personas del futuro y transhumanismo", "Liderazgo y transformación", "Objetivos de Desarrollo Sostenible"]
        }
    },
    {
        id: 7,
        title: "Marketing movil (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/marketingmovil.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Marketing_movil_Modulos_3_y_4.pdf",
        contenido: {
            "Módulo 3": ["Herramientas para llegar a los consumidores", "Marketing de proximidad y localización", "Cupones y códigos BIDI", "Aplicaciones, in-app marketing y advergaming"],
            "Módulo 4": ["Comercio electrónico móvil (m-commerce)", "Tácticas de m-commerce", "Redes sociales", "Medición del retorno"]
        }
    },
    {
        id: 8,
        title: "Derecho registral (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/derechoregistral.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Derecho_registral_Modulos_1_y_2.pdf",
        contenido: {
            "Módulo 1": ["Publicidad registral", "Efectos de la registración", "Técnicas de registración", "Principios registrales"],
            "Módulo 2": ["Registro de la propiedad", "Constitución y oponibilidad de los derechos reales", "Conjuntos inmobiliarios", "Derechos reales adquiridos en subasta"]
        }
    },
    {
        id: 9,
        title: "Derecho registral (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/derechoregistral.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Derecho_registral_Modulos_3_y_4.pdf",
        contenido: {
            "Módulo 3": ["Bienes registrables y medidas cautelares", "Registro Nacional de Créditos Prendarios", "Registro Nacional de Buques y Aeronaves"],
            "Módulo 4": ["Registro de semovientes", "Derecho de autor", "Registración y contratos de edición", "Derechos industriales"]
        }
    },
    {
        id: 10,
        title: "Administracion de Operaciones (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/administraciondeoperaciones.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Administracion_de_Operaciones_Modulos_3_y_4.pdf",
        contenido: {
            "Módulo 3": ["Distribución de instalaciones (parte 1)", "Distribución de instalaciones (parte 2)", "Capacidad y restricciones (parte 1)", "Capacidad y restricciones (parte 2)"],
            "Módulo 4": ["Recursos humanos y planeación de la mano de obra", "Diseño del trabajo y análisis de métodos", "Ergonomía y estándares de mano de obra", "Calidad y administración de la calidad total"]
        }
    },
    {
        id: 11,
        title: "Macroeconomia",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/macroeconomia.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Macroeconomia_Modulo_3.pdf",
        contenido: {
            "Módulo 3": ["La medición de la renta de un país", "PBI real y nominal", "Demanda y oferta agregada", "La política económica"]
        }
    },
    {
        id: 12,
        title: "Filosofia",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/filosofia.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Filosofia_Modulos_3_y_4.pdf",
        contenido: {
            "Módulo 3": ["Hegel y Marx", "Nietzsche, Heidegger y Sartre", "Husserl y Ortega y Gasset", "La filosofía contemporánea como crítica"],
            "Módulo 4": ["Popper: método, verdad y demarcación", "Kuhn: paradigmas y revoluciones científicas", "Gadamer: lenguaje, tradición e historicidad", "Foucault, Rawls y Honneth: ética y política"]
        }
    },
    {
        id: 13,
        title: "Psicologia y Sociologia Laboral (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/psicologiasociologialaboral.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Psicologia_Organizaciones_M1_M2.pdf",
        contenido: {
            "Módulo 1": ["Sociología (Comte)", "Cambio social (Marx, Weber y Durkheim)", "Psicología laboral (Mayo, Lewin, Pichon Rivière)", "Teoría evolutiva (Erikson)"],
            "Módulo 2": ["La organización y sus definiciones", "Taylor, Ford, Toyota y la Teoría Z", "La organización como sistema e identidad", "Organización formal e informal"]
        }
    },
    {
        id: 14,
        title: "Psicologia y Sociologia Laboral (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/psicologiasociologialaboral.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Psicologia_Organizaciones_M3_M4.pdf",
        contenido: {
            "Módulo 3": ["Poder y autoridad", "Cultura organizacional y grupos", "Motivación, roles y liderazgo", "Globalización y competitividad"],
            "Módulo 4": ["Selección del personal", "Capacitación y ergonomía", "Equipos de trabajo y planes de emergencia", "Salud psicofísica: estrés, burnout y mobbing"]
        }
    },
    {
        id: 15,
        title: "Ciencias de la Ocupacion (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/cienciasdelaocupacion.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Ciencias_Ocupacion_M1_M2.pdf",
        contenido: {
            "Módulo 1": ["Bases históricas y filosóficas de la CO", "Los períodos de Bing", "Concepto de ocupación", "Paradigmas emergentes"],
            "Módulo 2": ["Antecedentes de la TO y la CO", "La TO basada en la CO", "Aplicaciones de la CO y la TO", "Modelos de diversidad funcional"]
        }
    },
    {
        id: 16,
        title: "Ciencias de la Ocupacion (Modulos 3 y 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/cienciasdelaocupacion.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Ciencias_Ocupacion_M3_M4.pdf",
        contenido: {
            "Módulo 3": ["La CO hoy", "Cultura y ocupación", "Las AVD como instrumento", "Ocupación y desarrollo humano"],
            "Módulo 4": ["Teorías y metodologías", "CO-OP, tarea y modelos ecológicos", "MOHO y adaptación ocupacional", "Epistemología e investigación"]
        }
    },
    {
        id: 17,
        title: "Identificacion Fisica Humana",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/identificacionfisicahumana.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Identificacion_Fisica_Humana.pdf",
        contenido: {
            "Módulo 1": ["Historia de la dactiloscopia", "Identidad e identificación", "Evolución histórica de la identificación", "Antropometría (Bertillon)", "Quetelet y el retrato hablado", "Lombroso"],
            "Módulo 2": ["Papiloscopía", "Fundamentos de la papiloscopía", "Rastros de pisada", "Scopometría", "Otros sistemas de identificación", "Protocolo de huellas a personas NN"]
        }
    },
    {
        id: 18,
        title: "Matematica",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/matematica.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Matematica2.pdf",
        contenido: {
            "Módulo 1": ["Modelos lineales, cuadráticos y cúbicos", "Funciones exponenciales y logarítmicas"],
            "Módulo 2": ["Límites: estimación numérica y gráfica", "Límites laterales y continuidad"],
            "Módulo 3": ["Rectas secantes y tangentes: la derivada", "Reglas de derivación, máximos, mínimos y concavidad"],
            "Módulo 4": ["Área bajo la curva e integral definida", "Integral indefinida, aplicaciones y excedentes"]
        }
    },
    {
        id: 19,
        title: "Administracion de Operaciones (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/administraciondeoperaciones.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Administracion_de_Operaciones.pdf",
        contenido: {
            "Módulo 1": ["Concepto de administración de operaciones", "El administrador y las 10 decisiones críticas", "Productividad", "Globalización y cadenas de suministro", "Misión y ventaja competitiva", "Estrategia de operaciones global"],
            "Módulo 2": ["Diseño de bienes y servicios", "Nuevos productos y QFD", "Estrategia y diseño del proceso", "Tecnología y rediseño de procesos"]
        }
    },
    {
        id: 20,
        title: "Tecnologia y economia digital",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/tecnologiaeconomiadigital.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Tecnologia_M1_M2.pdf",
        contenido: {
            "Módulo 1": ["Ciencia, técnica y tecnología", "Las tres dimensiones de la tecnología", "Paradigmas y disrupción", "Revoluciones industriales e Industria 4.0", "Sistemas económicos y oferta y demanda"],
            "Módulo 2": ["Emprendedores, startups y Lean Startup", "Economía digital y plataformas", "Transformación digital", "Inteligencia artificial y Big Data", "Realidad virtual, metaverso y privacidad"]
        }
    },
    {
        id: 21,
        title: "Historia del Derecho (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/historiadelderecho.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Historia_del_Derecho_M1_M2.pdf",
        contenido: {
            "Módulo 1": ["Historia e historia del derecho", "Legislación visigoda y derecho foral", "Derecho común y Siete Partidas", "Títulos sobre América", "Derecho indiano y organización de las Indias"],
            "Módulo 2": ["Sociedad estamental de Indias", "Encomienda, mita y yanaconazgo", "Política económica, tierras y minas", "Derecho privado indiano"]
        }
    },
    {
        id: 22,
        title: "Marketing movil (Modulos 1 a 4)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/marketingmovil.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Marketing_Movil_M1_M2.pdf",
        contenido: {
            "Módulo 1": ["Qué es el marketing móvil", "Ecosistema móvil y voice marketing", "Estrategias y desarrollo de campañas"],
            "Módulo 2": ["Uso de los dispositivos móviles", "Cuándo usar marketing móvil", "Estrategias de mercado y métricas"],
            "Módulo 3": ["Contenidos optimizados y mobile learning", "Landing pages, webs y apps", "Formatos, redes y publicidad"],
            "Módulo 4": ["Herramientas para crear apps", "Nomofobia y marketing responsable", "Display, video y anuncios pagos"]
        }
    },
    {
        id: 23,
        title: "Derecho Penal I (Modulos 1 y 2)",
        uni: "Siglo 21",
        price: 2500,
        año: "Primer año",
        url: "/materia/derechopenal.png",
        urlPDF: "https://raw.githubusercontent.com/SalvaZum/pfds/main/Resumen_Derecho_Penal__M1_M2.pdf",
        contenido: {
            "Módulo 1": ["Qué es el Derecho Penal", "Concepciones y principios limitadores", "Ciencia penal", "Evolución de las ideas penales", "Derecho penal y Constitución"],
            "Módulo 2": ["La ley penal y su validez", "Teoría del delito", "Tipo doloso y tipo culposo", "Bien jurídico y antijuridicidad"]
        }
    }
];

export async function subirDatosIniciales() {
  try {
    for (const item of listaResumenes) {
      // Creamos/actualizamos cada documento en la colección "resumenes" usando su id como identificador
      await setDoc(doc(db, "resumenes", String(item.id)), item);
    }
    console.log("¡Todos los datos se subieron a Firebase con éxito!");
    alert("¡Datos subidos correctamente a Firestore!");
  } catch (error) {
    console.error("Error al subir los datos: ", error);
    alert("Hubo un error al subir los datos. Revisa la consola.");
  }
}