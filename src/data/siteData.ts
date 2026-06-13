export const siteData = {
  name: "BOUKHARI HOME",
  tagline: "Cuisines Équipées & Design d'Intérieur — Tétouan",
  slogan: "Votre cuisine sur mesure à Tétouan",
  description:
    "Spécialiste en cuisine équipée sur mesure à Tétouan. Conception, fabrication et installation de cuisines modernes, placards dressing, salles de bain et revêtements muraux. Devis gratuit.",

  services: [
    {
      title: "Cuisines Équipées",
      description:
        "Cuisines modernes sur mesure à Tétouan. Conception 3D, matériaux haut de gamme et installation professionnelle. Cuisine ouverte, îlot central, rangements intelligents.",
      icon: "🍽️",
    },
    {
      title: "Décoration Intérieure",
      description:
        "Espaces sur mesure qui reflètent votre personnalité. De la conception à la réalisation, chaque détail est pensé pour harmonie et bien-être.",
      icon: "🪴",
    },
{
      title: "Placards & Dressings",
      description:
        "Solutions de rangement intelligentes et élégantes, optimisant chaque espace avec un souci du détail exceptionnel.",
      icon: "🚪",
    },
    {
      title: "Revêtements Muraux",
      description:
        "Panneaux muraux, miroirs sur mesure et cloisons décoratives qui transforment vos murs en œuvres d'art.",
      icon: "✨",
    },
    {
      title: "Salles de Bain",
      description:
        "Sanctuaires de bien-être au design épuré, utilisant des matériaux nobles et une lumière douce pour une expérience spa.",
      icon: "🛁",
    },
  ],

  videos: [
    { id: 1, title: "Cuisines Équipées", category: "Cuisine", duration: "0:34", src: "/videos/cuisine-equipee.mp4" },
    { id: 2, title: "Projet Résidentiel", category: "Projet", duration: "0:39", src: "/videos/projet-residentiel.mp4" },
    { id: 3, title: "Dressing de Luxe", category: "Dressing", duration: "0:45", src: "/videos/dressing-de-luxe.mp4" },
    { id: 4, title: "Salle de Bain Spa", category: "Salle de Bain", duration: "1:05" },
    { id: 5, title: "Revêtement Miroir", category: "Murs", duration: "0:40" },
    { id: 6, title: "Salon Moderne", category: "Salon", duration: "0:45", src: "/videos/cuisine-moderne.mp4" },
    { id: 7, title: "Cuisine Contemporaine", category: "Cuisine", duration: "1:58", src: "/videos/cuisine-equipee-2.mp4" },
    { id: 8, title: "Cuisine Premium", category: "Cuisine", duration: "1:58", src: "/videos/cuisine-equipee-3.mp4" },
  ],

  gallery: [
    { src: "/images/gallery/mural-1.jpg", title: "Bardage Bois", category: "Revêtement Mural" },
    { src: "/images/gallery/mural-2.jpg", title: "Habillage Moderne", category: "Revêtement Mural" },
    { src: "/images/gallery/mural-3.jpg", title: "Design Contemporain", category: "Décoration" },
    { src: "/images/gallery/mural-4.jpg", title: "Style Industriel", category: "Revêtement Mural" },
    { src: "/images/gallery/decoration.jpg", title: "Aménagement Intérieur", category: "Décoration" },
    { src: "/images/gallery/instagram.jpg", title: "Projet Instagram", category: "Réseaux" },
  ],

  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE || "0699616462",
    email: process.env.NEXT_PUBLIC_EMAIL || "Service.bkhome@gmail.com",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK || "https://www.facebook.com/boukharibm",
    address: "Avenue Mohamed Daoud, Tétouan, Maroc",
    coordinates: { lat: 35.5698, lng: -5.3688 },
    googleMapsUrl: "https://maps.google.com/?q=Avenue+Mohamed+Daoud,+Tétouan,+Maroc",
  },

  hours: [
    { day: "Lun – Ven", hours: "09:00 – 19:00" },
    { day: "Samedi", hours: "10:00 – 17:00" },
    { day: "Dimanche", hours: "Fermé" },
  ],
};
