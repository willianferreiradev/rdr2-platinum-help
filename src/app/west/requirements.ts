// https://www.powerpyx.com/red-dead-redemption-2-100-guide-checklist/
function item(id: string, pt: string, en: string) {
  return { id, pt, en };
}
export const sections = [
  {
    pt: "Missões e eventos",
    en: "Missions and events",
    items: [
      item(
        "story",
        "Conclua a história e os dois epílogos.",
        "Finish the story and both epilogues.",
      ),
      item(
        "strangers",
        "Conclua 10 séries de missões de desconhecidos.",
        "Finish 10 stranger mission strands.",
      ),
      item("bounties", "Entregue 5 procurados.", "Turn in 5 bounties."),
      item(
        "encounters",
        "Participe de 25 encontros aleatórios.",
        "Complete 25 chance encounters.",
      ),
      item(
        "ambush",
        "Sobreviva a uma emboscada de gangue.",
        "Survive a gang ambush.",
      ),
      item(
        "hideouts",
        "Elimine os inimigos em 6 esconderijos de gangues.",
        "Clear 6 gang hideouts.",
      ),
    ],
  },
  {
    pt: "Colecionáveis",
    en: "Collectibles",
    items: [
      item(
        "poi",
        "Registre um ponto de interesse no diário.",
        "Sketch a point of interest in your journal.",
      ),
      item(
        "graves",
        "Preste homenagem nos 9 túmulos.",
        "Pay respects at all 9 graves.",
      ),
      item(
        "cards",
        "Complete uma série de 12 cartas de cigarro.",
        "Complete one matching set of 12 cigarette cards.",
      ),
      item(
        "bones",
        "Encontre os 30 ossos de dinossauro e conclua a missão de Deborah.",
        "Find all 30 dinosaur bones and finish Deborah’s quest.",
      ),
      item(
        "legendfish",
        "Envie os 13 peixes lendários e conclua a missão de Jeremy Gill.",
        "Mail all 13 legendary fish and finish Jeremy Gill’s quest.",
      ),
      item(
        "exotics",
        "Entregue as 5 listas de itens exóticos de Algernon Wasp.",
        "Deliver all 5 exotic orders for Algernon Wasp.",
      ),
      item(
        "carvings",
        "Localize as 10 esculturas rupestres e conclua a missão de Francis.",
        "Find all 10 rock carvings and finish Francis’s quest.",
      ),
      item(
        "hunting",
        "Complete as 5 solicitações de caça e visite a taxidermista.",
        "Finish all 5 hunting requests and visit the taxidermist.",
      ),
      item(
        "treasure",
        "Complete uma sequência de mapas até encontrar o tesouro.",
        "Follow one full treasure map trail to its reward.",
      ),
      item(
        "dreams",
        "Encontre os 20 filtros dos sonhos e investigue a pista final.",
        "Find all 20 dreamcatchers and investigate the final clue.",
      ),
    ],
  },
  {
    pt: "Compêndio",
    en: "Compendium",
    items: [
      item(
        "animals",
        "Descubra 50 espécies de animais.",
        "Discover 50 animal species.",
      ),
      item(
        "gear",
        "Obtenha 10 equipamentos diferentes.",
        "Obtain 10 distinct pieces of equipment.",
      ),
      item("fish", "Pesque 10 espécies de peixe.", "Catch 10 fish species."),
      item("gangs", "Descubra 6 gangues.", "Discover 6 gangs."),
      item(
        "horses",
        "Descubra 10 raças de cavalos.",
        "Discover 10 horse breeds.",
      ),
      item("plants", "Colete 20 tipos de plantas.", "Gather 20 plant species."),
      item("weapons", "Use 48 armas diferentes.", "Use 48 different weapons."),
    ],
  },
  {
    pt: "Jogador",
    en: "Player",
    items: [
      item(
        "stats",
        "Maximize a Saúde, o Vigor e os Olhos da Morte. Compre os equipamentos reforçados do armadilheiro.",
        "Max out Health, Stamina and Dead Eye. Buy reinforced equipment from the trapper.",
      ),
      item(
        "bond",
        "Alcance o nível 4 de vínculo com um cavalo.",
        "Reach bonding level 4 with a horse.",
      ),
      item(
        "challenges",
        "Conclua os 10 desafios de cada uma das 9 categorias.",
        "Complete all 10 challenges in each of the 9 categories.",
      ),
    ],
  },
  {
    pt: "Diversos",
    en: "Miscellaneous",
    items: [
      item(
        "shacks",
        "Entre em 5 cabanas diferentes.",
        "Enter 5 different shacks.",
      ),
      item(
        "legendary",
        "Abata 5 animais lendários.",
        "Kill 5 legendary animals.",
      ),
      item(
        "games",
        "Jogue pôquer, blackjack, dominó e jogo da faca.",
        "Play poker, blackjack, dominoes and five finger fillet.",
      ),
      item(
        "speakers",
        "Interaja com 5 oradores, excêntricos ou ativistas de rua.",
        "Interact with 5 ranters, ravers or campaigners.",
      ),
      item("bath", "Tome um banho em um hotel.", "Take a bath at a hotel."),
      item(
        "show",
        "Assista a uma projeção, como a de Valentine.",
        "Watch a picture show, for example in Valentine.",
      ),
      item(
        "theater",
        "Assista a uma apresentação no Théâtre Râleur em Saint Denis.",
        "Attend a performance at Théâtre Râleur in Saint Denis.",
      ),
      item(
        "craft",
        "Prepare uma receita de cada tipo (comida, tônico, munição, caça, cuidados com cavalos e arma).",
        "Craft one of each type (food, tonic, ammunition, hunting item, horse care item and weapon).",
      ),
      item(
        "rob",
        "Assalte uma diligência, uma residência, uma loja e um trem.",
        "Rob a stagecoach, a homestead, a shop and a train.",
      ),
    ],
  },
];
