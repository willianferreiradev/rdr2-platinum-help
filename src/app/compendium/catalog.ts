// Story mode entries cross-checked against PowerPyx and LMI (see README).
import { plants } from "./plants";

export interface Entry {
  en: string;
  pt: string;
  es: string;
  series?: number;
  fishPosition?: string;
  legendary?: boolean;
}
function entry(en: string, pt = en, es = en): Entry {
  return { en, pt, es };
}
const equipment = [
  entry("Lasso", "Laço", "Lazo"),
  entry("Binoculars", "Binóculos", "Prismáticos"),
  entry("Fishing Rod", "Vara de pesca", "Caña de pescar"),
  entry("Electric Lantern", "Lanterna elétrica", "Farol eléctrico"),
  entry("Old Lantern", "Lanterna antiga", "Farol antiguo"),
  entry("Camera", "Câmera", "Cámara"),
];
const belts = [
  entry("Bandolier", "Bandoleira", "Bandolera"),
  entry("Gun Belt", "Cinturão", "Cinturón"),
  entry("Holster", "Coldre", "Funda"),
  entry("Off-Hand Holster", "Coldre secundário", "Funda secundaria"),
];
const challenges = [
  entry("Bandit", "Bandido", "Bandido"),
  entry("Explorer", "Explorador", "Explorador"),
  entry("Gambler", "Apostador", "Tahúr"),
  entry("Herbalist", "Herbalista", "Herbolario"),
  entry("Horseman", "Cavaleiro", "Jinete"),
  entry("Master Hunter", "Mestre caçador", "Maestro cazador"),
  entry("Sharpshooter", "Atirador de elite", "Tirador"),
  entry("Survivalist", "Sobrevivente", "Superviviente"),
  entry("Weapons Expert", "Especialista em armas", "Experto en armas"),
];
const bags = [
  entry("Ingredients", "Ingredientes", "Ingredientes"),
  entry("Materials", "Materiais", "Materiales"),
  entry("Valuables", "Objetos de valor", "Objetos de valor"),
  entry("Tonics", "Tônicos", "Tónicos"),
  entry("Legend of the East", "Lenda do Leste", "Leyenda del Este"),
  entry("Kit", "Kit", "Equipo"),
  entry("Provisions", "Provisões", "Provisiones"),
];
const talismans = [
  entry("Alligator Tooth", "Dente de jacaré", "Diente de caimán"),
  entry("Boar Tusk", "Presa de javali", "Colmillo de jabalí"),
  entry("Bison Horn", "Chifre de bisão", "Cuerno de bisonte"),
  entry("Bear Claw", "Garra de urso", "Garra de oso"),
  entry("Eagle Talon", "Garra de águia", "Garra de águila"),
  entry("Raven Claw", "Garra de corvo", "Garra de cuervo"),
];
const charms = [
  entry(
    "Tatanka Bison Horn",
    "Chifre de bisão Tatanka",
    "Cuerno de bisonte Tatanka",
  ),
  entry("Beaver Tooth", "Dente de castor", "Diente de castor"),
  entry("Buck Antler", "Galhada de cervo", "Asta de ciervo"),
  entry("Cougar Fang", "Presa de puma", "Colmillo de puma"),
  entry("Coyote Fang", "Presa de coiote", "Colmillo de coyote"),
  entry("Elk Antler", "Galhada de uapiti", "Asta de uapití"),
  entry("Fox Claw", "Garra de raposa", "Garra de zorro"),
  entry("Moose Antler", "Galhada de alce", "Asta de alce"),
  entry("Owl Feather", "Pena de coruja", "Pluma de búho"),
  entry("Pronghorn Horn", "Chifre de antílope", "Cuerno de berrendo"),
  entry("Ram Horn", "Chifre de carneiro", "Cuerno de carnero"),
  entry("Iguana Scale", "Escama de iguana", "Escama de iguana"),
  entry("Wolf Heart", "Coração de lobo", "Corazón de lobo"),
  entry("Lion’s Paw", "Pata de leão", "Pata de león"),
  entry("Panther’s Eye", "Olho de pantera", "Ojo de pantera"),
  entry("Turtle Shell", "Casco de tartaruga", "Caparazón de tortuga"),
  entry("Hawk Talon", "Garra de falcão", "Garra de halcón"),
  entry("Cat Eye", "Olho de gato", "Ojo de gato"),
  entry("Crow Beak", "Bico de corvo", "Pico de cuervo"),
  entry("Shark Tooth", "Dente de tubarão", "Diente de tiburón"),
];
const fish = [
  entry("Bluegill", "Perca-Sol de Guelras Azuis", "Pez sol"),
  entry("Chain Pickerel", "Lúcio-Negro", "Lucio cadena"),
  entry(
    "Redfin Pickerel",
    "Lúcio de nadadeiras vermelhas",
    "Lucio de aleta roja",
  ),
  entry("Rock Bass", "Robalo-das-rochas", "Perca de roca"),
  entry("Smallmouth Bass", "Achigã de boca pequena", "Lubina de boca pequeña"),
  entry("Bullhead Catfish", "Bagre-cabeçudo", "Pez gato cabeza de toro"),
  entry("Perch", "Perca", "Perca"),
  entry("Lake Sturgeon", "Esturjão do lago", "Esturión de lago"),
  entry("Largemouth Bass", "Achigã de boca grande", "Lubina de boca grande"),
  entry("Steelhead Trout", "Truta arco-íris", "Trucha arcoíris"),
  entry("Channel Catfish", "Bagre-do-canal", "Pez gato de canal"),
  entry(
    "Longnose Gar",
    "Peixe-agulha de focinho longo",
    "Pejelagarto de hocico largo",
  ),
  entry("Muskie", "Lúcio-almiscarado", "Lucio almizclero"),
  entry("Northern Pike", "Lúcio do norte", "Lucio del norte"),
  entry("Sockeye Salmon", "Salmão-vermelho", "Salmón rojo"),
];
// Coordinates relative to the area left after cropping each 206 × 128 image.
function fishPosition(i: number, legendary: boolean) {
  const [width, height, left, top] = legendary
    ? [1252, 657, 41, 122]
    : [1237, 641, 28, 100];
  const x = (left + 245 * (i % 5)) / (width - 206);
  const y = (top + 169.5 * Math.floor(i / 5)) / (height - 128);
  return x * 100 + "% " + y * 100 + "%";
}
const horses = [
  "American Paint",
  "American Standardbred",
  "Andalusian",
  "Appaloosa",
  "Arabian",
  "Ardennes",
  "Belgian Draft",
  "Dutch Warmblood",
  "Hungarian Halfbred",
  "Kentucky Saddler",
  "Missouri Fox Trotter",
  "Morgan",
  "Mustang",
  "Nokota",
  "Shire",
  "Suffolk Punch",
  "Tennessee Walker",
  "Thoroughbred",
  "Turkoman",
];
const sets = [
  entry("Gunslingers", "Pistoleiros", "Pistoleros"),
  entry("Artists", "Artistas", "Artistas"),
  entry("Vistas of America", "Paisagens da América", "Vistas de América"),
  entry("Gems of Beauty", "Joias da beleza", "Joyas de la belleza"),
  entry("Flora", "Flora", "Flora"),
  entry("Stage stars", "Estrelas do palco", "Estrellas del escenario"),
  entry("Fauna"),
  entry("Travel", "Viagens", "Viajes"),
  entry("Champions", "Campeões", "Campeones"),
  entry("Inventions", "Invenções", "Inventos"),
  entry("Horses", "Cavalos", "Caballos"),
  entry("Americans", "Americanos", "Americanos"),
];
const weapons = [
  ...[
    "Cattleman",
    "Granger",
    "Flaco",
    "John",
    "Double Action",
    "Algernon",
    "Micah",
    "Schofield",
    "Calloway",
    "Otis Miller",
    "High Roller",
    "LeMat",
  ].map((n) => entry(n + " Revolver", "Revólver " + n, "Revólver " + n)),
  ...["Volcanic", "Semi-Automatic", "Mauser", "Midnight", "M1899"].map((n) =>
    entry(n + " Pistol", "Pistola " + n, "Pistola " + n),
  ),
  ...["Carbine", "Lancaster", "Litchfield", "Evans"].map((n) =>
    entry(n + " Repeater", "Carabina " + n, "Repetidor " + n),
  ),
  ...[
    "Varmint",
    "Springfield",
    "Bolt Action",
    "Rolling Block",
    "Rare Rolling Block",
    "Carcano",
  ].map((n) => entry(n + " Rifle", "Rifle " + n, "Fusil " + n)),
  ...[
    entry("Sawed-Off", "Cano serrado", "Recortada"),
    entry("Double-Barreled", "Cano duplo", "Doble cañón"),
    entry("Rare", "Rara", "Rara"),
    entry("Pump-Action", "Ação por bombeamento", "Corredera"),
    entry("Semi-Auto", "Semiautomática", "Semiautomática"),
    entry("Repeating", "Repetição", "Repetición"),
  ].map((n) =>
    entry(n.en + " Shotgun", "Escopeta · " + n.pt, "Escopeta · " + n.es),
  ),
  entry("Bow", "Arco", "Arco"),
  entry("Unarmed", "Desarmado", "Sin armas"),
  entry("Fire Bottle", "Coquetel molotov", "Cóctel molotov"),
  entry("Volatile Fire Bottle", "Molotov volátil", "Molotov volátil"),
  entry("Dynamite", "Dinamite", "Dinamita"),
  entry("Volatile Dynamite", "Dinamite volátil", "Dinamita volátil"),
  entry("Throwing Knife", "Faca de arremesso", "Cuchillo arrojadizo"),
  entry(
    "Improved Throwing Knife",
    "Faca de arremesso melhorada",
    "Cuchillo arrojadizo mejorado",
  ),
  entry(
    "Poison Throwing Knife",
    "Faca de arremesso envenenada",
    "Cuchillo arrojadizo envenenado",
  ),
  entry("Tomahawk"),
  entry("Improved Tomahawk", "Tomahawk melhorado", "Tomahawk mejorado"),
  entry("Homing Tomahawk", "Tomahawk teleguiado", "Tomahawk teledirigido"),
  entry("Ancient Tomahawk", "Tomahawk antigo", "Tomahawk antiguo"),
  entry("Cleaver", "Cutelo", "Cuchilla"),
  entry("Machete", "Facão"),
  entry("Broken Pirate Sword", "Espada pirata quebrada", "Espada pirata rota"),
  entry("Hunting Knife", "Faca de caça", "Cuchillo de caza"),
  entry("John’s Knife", "Faca de John", "Cuchillo de John"),
  entry("Antler Knife", "Faca de chifre", "Cuchillo de asta"),
  entry(
    "Civil War Knife",
    "Faca da Guerra Civil",
    "Cuchillo de la Guerra Civil",
  ),
  entry("Jawbone Knife", "Faca de mandíbula", "Cuchillo de mandíbula"),
  entry("Wide-Blade Knife", "Faca de lâmina larga", "Cuchillo de hoja ancha"),
  entry("Ornate Dagger", "Adaga ornamentada", "Daga ornamentada"),
  entry("Hatchet", "Machadinha", "Hacha"),
  entry("Hewing Hatchet", "Machadinha de desbaste", "Hacha de desbaste"),
  entry("Viking Hatchet", "Machadinha viking", "Hacha vikinga"),
  entry("Hunter Hatchet", "Machadinha de caçador", "Hacha de cazador"),
  entry(
    "Rusted Hunter Hatchet",
    "Machadinha de caçador enferrujada",
    "Hacha de cazador oxidada",
  ),
  entry("Double Bit Hatchet", "Machadinha dupla", "Hacha de doble filo"),
  entry(
    "Rusted Double Bit Hatchet",
    "Machadinha dupla enferrujada",
    "Hacha de doble filo oxidada",
  ),
];
const flora = plants.map(([pt, en, es]) => entry(en, pt, es));
export const catalog: Record<string, Entry[]> = {
  gear: [
    ...equipment,
    ...belts.map((b) =>
      entry("Upgraded " + b.en, b.pt + " · Melhorado", b.es + " · Mejorado"),
    ),
    ...bags.map((b) =>
      entry(b.en + " Satchel", "Bolsa · " + b.pt, "Zurrón · " + b.es),
    ),
    ...talismans.map((t) =>
      entry(t.en + " Talisman", "Talismã · " + t.pt, "Talismán · " + t.es),
    ),
    ...charms.map((t) =>
      entry(t.en + " Trinket", "Amuleto · " + t.pt, "Abalorio · " + t.es),
    ),
    ...challenges.flatMap((c) =>
      belts.map((b) =>
        entry(c.en + " " + b.en, c.pt + " · " + b.pt, c.es + " · " + b.es),
      ),
    ),
  ],
  fish: [
    ...fish.map((row, i) => ({ ...row, fishPosition: fishPosition(i, false) })),
    // The legendary bullhead precedes the redfin pickerel in the game.
    ...[
      ...fish.slice(0, 2),
      fish[5],
      ...fish.slice(2, 5),
      ...fish.slice(6),
    ].map((f, i) => ({
      ...entry(
        "Legendary " + f.en,
        f.pt + (/^(Perca|Truta)/.test(f.pt) ? " Lendária" : " Lendário"),
        "Legendario · " + f.es,
      ),
      legendary: true,
      fishPosition: fishPosition(i, true),
    })),
  ],
  horses: horses.map((n) => entry(n)),
  gangs: [
    "Lemoyne Raiders",
    "O’Driscoll Boys",
    "Murfree Brood",
    "Skinner Brothers",
    "Laramie Gang",
    "Del Lobos",
  ].map((n) => entry(n)),
  weapons,
  plants: flora,
  herbalist: flora,
  cards: sets.flatMap((set, series) =>
    Array.from({ length: 12 }, (_, i) => ({
      ...entry(
        set.en + " #" + (i + 1),
        set.pt + " #" + (i + 1),
        set.es + " #" + (i + 1),
      ),
      series,
    })),
  ),
};
