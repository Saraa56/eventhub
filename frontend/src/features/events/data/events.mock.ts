import type { Event } from "../types/event.types";
import article1 from "../../../assets/article1.png";
import article2 from "../../../assets/article2.png";
import article3 from "../../../assets/article3.png";

export const events: Event[] = [
{
    id: "evt-001",
    title: "Summit de CEOs 2025",
    description: "La reunión anual de líderes empresariales más influyentes de Latinoamérica. Una noche de networking, paneles estratégicos y gastronomía de autor.",
    organizer: "Experience Club",
    date: "15 Sep 2025",
    time: "19:00",
    location: "Gran Salón Presidente",
    city: "Ciudad de México",
    participants: 247,
    capacity: 300,
    status: "PRÓXIMO",
    category: "Corporativo",
    image: article2,
    price: {
        amount: 4500,
        currency: "MXN"
    },
    contactEmail: "info@eventario.co",
    contactPhone: "+52 55 1234 5678"
},
  {
    id: "evt-002",
    title: "AI & Cloud Tech Forum 2025",
    description: "Conferencia internacional sobre inteligencia artificial generativa, arquitectura en la nube y ciberseguridad con talleres prácticos en vivo.",
    organizer: "Latam Tech Hub",
    date: "04 Oct 2025",
    time: "09:30",
    location: "Centro de Convenciones Ágora",
    city: "Bogotá",
    participants: 480,
    capacity: 500,
    status: "PRÓXIMO",
    category: "Tecnología",
    image: article3,
    price: {
      amount: 320000,
      currency: "COP"
    },
    contactEmail: "contacto@latamtechhub.co",
    contactPhone: "+57 601 765 4321"
  },
  {
    id: "evt-003",
    title: "Noche de Cata y Maridaje Sensorial",
    description: "Degustación exclusiva de vinos de reserva y cocina de vanguardia guiada por sommeliers reconocidos internacionalmente.",
    organizer: "Cava & Origen",
    date: "18 Oct 2025",
    time: "20:00",
    location: "Terraza Mirador Reforma",
    city: "Ciudad de México",
    participants: 60,
    capacity: 60,
    status: "AGOTADO",
    category: "Gastronomía",
    image: "",
    price: {
      amount: 1850,
      currency: "MXN"
    },
    contactEmail: "reservas@cavayorigen.mx",
    contactPhone: "+52 55 8765 4321"
  },
  {
    id: "evt-004",
    title: "Foro de Inversión y Capital Privado",
    description: "Encuentro estratégico entre fondos de venture capital, startups en etapa de crecimiento y analistas financieros de la región.",
    organizer: "Andes Capital Partners",
    date: "07 Nov 2025",
    time: "08:30",
    location: "Hotel W Santiago - Salón Gran Pacífico",
    city: "Santiago",
    participants: 175,
    capacity: 250,
    status: "PRÓXIMO",
    category: "Finanzas",
    image: "",
    price: {
      amount: 145000,
      currency: "CLP"
    },
    contactEmail: "eventos@andescapital.cl",
    contactPhone: "+56 2 2345 6789"
  },
  {
    id: "evt-005",
    title: "Festival de Diseño e Innovación Urbana",
    description: "Exposiciones interactivas, charlas magistrales sobre arquitectura sostenible y muestras de diseño industrial contemporáneo.",
    organizer: "Colectivo Creativo Sur",
    date: "22 Nov 2025",
    time: "11:00",
    location: "Usina del Arte",
    city: "Buenos Aires",
    participants: 610,
    capacity: 800,
    status: "PRÓXIMO",
    category: "Diseño y Arte",
    image: article1,
    price: {
      amount: 25000,
      currency: "ARS"
    },
    contactEmail: "hola@colectivosur.com.ar",
    contactPhone: "+54 11 4321 9876"
  },
  {
    id: "evt-006",
    title: "Gala Benéfica Impulso Educativo",
    description: "Cena de gala y subasta silenciosa destinada a financiar becas tecnológicas para jóvenes de comunidades vulnerables.",
    organizer: "Fundación Futuro Hoy",
    date: "05 Dic 2025",
    time: "19:30",
    location: "Museo de Arte de Lima (MALI)",
    city: "Lima",
    participants: 190,
    capacity: 220,
    status: "ÚLTIMOS CUPOS",
    category: "Social",
    image: article1,
    price: {
      amount: 420,
      currency: "PEN"
    },
    contactEmail: "gala@futurohoy.org.pe",
    contactPhone: "+51 1 654 3210"
  },
  {
    id: "evt-007",
    title: "Cumbre de Sostenibilidad y Energía Limpia",
    description: "Paneles con expertos sobre transición energética, economía circular y estrategias ESG aplicadas a grandes industrias.",
    organizer: "EcoBusiness Latam",
    date: "14 Ago 2025",
    time: "09:00",
    location: "Plaza Mayor Convenciones",
    city: "Medellín",
    participants: 350,
    capacity: 350,
    status: "FINALIZADO",
    category: "Sostenibilidad",
    image: "",
    price: {
      amount: 280000,
      currency: "COP"
    },
    contactEmail: "info@ecobusinesslatam.com",
    contactPhone: "+57 604 321 7890"
  }


];