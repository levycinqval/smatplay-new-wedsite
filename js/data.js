/*
  Réalisations : clients, catégories, dates et photos repris de la page
  https://www.smartplay.fr/realisation (photos copiées dans images/realisations).
  Les textes entre [crochets] sont à compléter avec Smart Play : rien n'est inventé.
  Chaque photo a un texte alternatif qui décrit ce qu'on y voit.
*/
const IMG = "images/realisations/";

const CATEGORIES = {
  bus: { label: "Publicité sur bus", page: "https://www.smartplay.fr/publicite-bus" },
  marquage: { label: "Marquage véhicule", page: "https://www.smartplay.fr/marquage-vehicule" },
  enseignes: { label: "Enseignes et signalétique", page: "https://www.smartplay.fr/enseignes-signaletiques" }
};

/* Étapes types par activité : modèle à valider avec l'équipe. */
const ETAPES_TYPES = {
  bus: ["Choix du réseau et des bus", "Création du visuel", "Impression", "Pose sur les bus", "Suivi de la campagne"],
  marquage: ["Prise de mesures du véhicule", "Maquette et validation", "Impression et découpe", "Pose par applicateur certifié"],
  enseignes: ["Étude du lieu", "Maquette et validation", "Fabrication", "Installation"]
};

/* photos : [nom du fichier, texte alternatif]. Une liste vide = photo à ajouter. */
const REALISATIONS = [
  { id: "chef-riko", client: "Chef Riko", categorie: "bus", date: "Mars 2021",
    photos: [["20210304-142012", "Bus noir habillé aux couleurs de Chef Riko : coq coloré, slogan en créole et produits du terroir"]] },
  { id: "traap", client: "TRAAP", categorie: "marquage", date: "Décembre 2020",
    photos: [["20201204-182117", "Utilitaire bleu et vert TRAAP, marquage anti chauve-souris, anti termites et dératisation"]] },
  { id: "capes", client: "Capès", categorie: "marquage", date: "Novembre 2020",
    photos: [["20201124-152459", "Voiture blanche habillée aux couleurs de l’eau pétillante Capès Dolé, avec papillons et éclaboussures"]] },
  { id: "saci", client: "SACI", categorie: "marquage", date: "Octobre 2020",
    photos: [["20201012-120254", "Technicien Smart Play posant un adhésif bleu à pois sur un utilitaire SACI"]] },
  { id: "air-caraibes", client: "Air Caraïbes", categorie: "marquage", date: "Septembre 2020",
    photos: [["20200905-170638", "Fourgon blanc et orange marqué Flex’il Pro et Air Caraïbes"]] },
  { id: "auto-partners-decembre-2019", client: "Auto Partners", categorie: "enseignes", date: "Décembre 2019",
    photos: [["20191224-083623", "Enseigne Auto Partners verte et noire, rétroéclairée, posée au sol avant installation"]] },
  { id: "creps", client: "CREPS", categorie: "enseignes", date: "Novembre 2019",
    photos: [["20191129-161420", "Trois kakémonos du CREPS Pointe-à-Pitre Antilles-Guyane avec des photos de sportifs"]] },
  { id: "rodolphe-sepho", client: "Rodolphe Sepho", categorie: "marquage", date: "Septembre 2019",
    photos: [["20190926-113339", "Catamaran avec voile Carrefour Market et coque marquée Smart Play, sur la mer"]] },
  { id: "auto-partners-aout-2019", client: "Auto Partners", categorie: "enseignes", date: "Août 2019",
    photos: [["20190810-145554", "Façade du magasin Auto Partners entièrement habillée de visuels de véhicules"]] },
  { id: "rci", client: "RCI", categorie: "marquage", date: "Juillet 2019", photos: [] },
  { id: "bus-granola", client: "Granola", categorie: "bus", date: "Juin 2019", photos: [] }
];

const photoUrl = (name) => `${IMG}${name}.jpg`;
