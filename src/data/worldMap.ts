import type { Fish, LocalizedText, Season, Villager } from '../types/stardew';
import { VILLAGER_WIKI_SCHEDULES, type WikiScheduleBlock } from './villagerSchedules';

export type MapRegionId =
  | 'desert'
  | 'mountain'
  | 'bus_stop'
  | 'town'
  | 'forest'
  | 'beach'
  | 'sewers'
  | 'ginger_island';

export type MapLayer = 'valley' | 'ginger_island';

export interface MapLocationSpot {
  id: string;
  region: MapRegionId;
  name: LocalizedText;
  /** Percentage X coordinate on the real Stardew Valley world map (0..100) */
  x: number;
  /** Percentage Y coordinate on the real Stardew Valley world map (0..100) */
  y: number;
  /** Percentage coordinates when displayed on the dedicated Ginger Island 1.6 map */
  gingerCoords?: {
    x: number;
    y: number;
  };
  villagerHint: LocalizedText;
  fishHint: LocalizedText;
}

export interface VillagerMapSpotEntry {
  spot: MapLocationSpot;
  isHome?: boolean;
  isDesert?: boolean;
  condition: LocalizedText;
  schedule: LocalizedText;
}

export interface WikiScheduleStepView {
  time: LocalizedText;
  spot: MapLocationSpot;
  text: LocalizedText;
}

export interface WikiScheduleBlockView {
  day?: number;
  isDesert?: boolean;
  primarySpot: MapLocationSpot;
  title: LocalizedText;
  steps: WikiScheduleStepView[];
}

export interface VillagerSeasonalSchedule {
  season: Season;
  specificDays: WikiScheduleBlockView[];
  conditions: WikiScheduleBlockView[];
  regularSchedule: WikiScheduleBlockView[];
}

export const MAP_REGION_LABELS: Record<MapRegionId, LocalizedText> = {
  desert: { en: 'Calico Desert', pt: 'Deserto Calico' },
  mountain: { en: 'The Mountain', pt: 'A Montanha' },
  bus_stop: { en: 'Bus Stop', pt: 'Ponto de Ônibus' },
  town: { en: 'Pelican Town', pt: 'Vila Pelicanos' },
  forest: { en: 'Cindersap Forest', pt: 'Floresta Cinzaseiva' },
  beach: { en: 'The Beach', pt: 'A Praia' },
  sewers: { en: 'The Sewers', pt: 'Os Esgotos' },
  ginger_island: { en: 'Ginger Island', pt: 'Ilha Gengibre' },
};

export const MAP_SPOTS: Record<string, MapLocationSpot> = {
  calico_desert: {
    id: 'calico_desert',
    region: 'desert',
    name: { en: 'Calico Desert', pt: 'Deserto Calico' },
    x: 13.5,
    y: 9.5,
    villagerHint: {
      en: 'Calico Desert plaza & Desert Festival grounds (accessible if the Bus is repaired).',
      pt: 'Área do Deserto Calico e Festival do Deserto (se o ônibus estiver reparado).',
    },
    fishHint: {
      en: 'Calico Desert pond north of the bus stop.',
      pt: 'Lago do Deserto Calico ao norte da parada do ônibus.',
    },
  },
  calico_oasis: {
    id: 'calico_oasis',
    region: 'desert',
    name: { en: 'Oasis (Calico Desert)', pt: 'Oásis (Deserto Calico)' },
    x: 9.5,
    y: 12.0,
    villagerHint: {
      en: 'Inside the Oasis shop at the southwest corner of Calico Desert (if the Bus is repaired).',
      pt: 'Dentro da loja Oásis no canto sudoeste do Deserto Calico (se o ônibus estiver reparado).',
    },
    fishHint: {
      en: 'Desert pond right outside the Oasis shop.',
      pt: 'Lago do deserto logo ao lado da loja Oásis.',
    },
  },
  desert_pond: {
    id: 'desert_pond',
    region: 'desert',
    name: { en: 'Calico Desert Pond', pt: 'Lago do Deserto Calico' },
    x: 15.5,
    y: 14.5,
    villagerHint: {
      en: 'Located in the northwest of Calico Desert near the Desert Trader.',
      pt: 'Localizado no noroeste do Deserto Calico perto da Comerciante do Deserto.',
    },
    fishHint: {
      en: 'Fish in the shallow oasis pond in Calico Desert (6:00 AM – 8:00 PM).',
      pt: 'Pesque no lago do oásis no Deserto Calico (06:00 – 20:00).',
    },
  },
  spa_railroad: {
    id: 'spa_railroad',
    region: 'mountain',
    name: { en: 'The Railroad & Spa', pt: 'Ferrovia e Spa' },
    x: 50.8,
    y: 12.2,
    villagerHint: {
      en: 'North of Carpenter’s Shop (unlocked Summer 3, Year 1). Alex trains here in Winter; Linus warms up by the Spa foyer in Winter.',
      pt: 'Ao norte da Carpintaria (abre Verão 3, Ano 1). Alex treina aqui no Inverno; Linus se aquece na entrada do Spa no Inverno.',
    },
    fishHint: {
      en: 'Small fountain water outside the Bathhouse yields paintings & trash.',
      pt: 'Fonte externa em frente à Casa de Banhos.',
    },
  },
  witch_swamp: {
    id: 'witch_swamp',
    region: 'mountain',
    name: { en: "Witch's Swamp", pt: 'Pântano da Bruxa' },
    x: 57.5,
    y: 6.5,
    villagerHint: {
      en: 'Reached through the cave at the northeast Railroad after completing Dark Talisman.',
      pt: 'Acessível pela caverna no nordeste da Ferrovia após a missão Talismã das Trevas.',
    },
    fishHint: {
      en: 'Dark swamp waters outside the Witch’s Hut (requires Void Mayonnaise for the Goblin).',
      pt: 'Águas escuras fora da Cabana da Bruxa (requer Maionese Nula para passar pelo Goblin).',
    },
  },
  carpenter_shop: {
    id: 'carpenter_shop',
    region: 'mountain',
    name: { en: "Carpenter's Shop (24 Mountain Rd)", pt: 'Carpintaria (Montanha)' },
    x: 58.2,
    y: 20.5,
    villagerHint: {
      en: 'North path above the Farm & Town. Robin runs the counter (9 AM–5 PM); Sebastian lives in the basement.',
      pt: 'Caminho norte acima da Fazenda e da Vila. Robin atende no balcão; Sebastian fica no porão.',
    },
    fishHint: {
      en: 'Cross the bridge east of the Carpenter’s Shop to reach the Mountain Lake.',
      pt: 'Atravesse a ponte a leste da Carpintaria para chegar ao Lago da Montanha.',
    },
  },
  linus_tent: {
    id: 'linus_tent',
    region: 'mountain',
    name: { en: "Linus's Tent & Treehouse", pt: 'Barraca do Linus e Casa na Árvore' },
    x: 63.3,
    y: 16.5,
    villagerHint: {
      en: 'Yellow tent tucked against the northern cliff east of the Carpenter’s Shop.',
      pt: 'Barraca amarela encostada no penhasco ao norte, a leste da Carpintaria.',
    },
    fishHint: {
      en: 'Just south of Linus’s tent lies the northern shore of Mountain Lake.',
      pt: 'Logo ao sul da barraca do Linus fica a margem norte do Lago da Montanha.',
    },
  },
  the_mines: {
    id: 'the_mines',
    region: 'mountain',
    name: { en: 'The Mines', pt: 'As Minas' },
    x: 68.5,
    y: 16.5,
    villagerHint: {
      en: 'Enter the Mines cave north of Mountain Lake; Dwarf is just right of the foyer behind a breakable rock.',
      pt: 'Entre na caverna ao norte do Lago da Montanha; o Anão fica à direita da entrada atrás de uma pedra.',
    },
    fishHint: {
      en: 'Underground pools inside The Mines: Floors 20 & 60 (Ghostfish) and Floor 100 (Lava Eel).',
      pt: 'Lagos subterrâneos nas Minas: Andares 20 e 60 (Peixe-fantasma) e Andar 100 (Enguia de Lava).',
    },
  },
  adventurers_guild: {
    id: 'adventurers_guild',
    region: 'mountain',
    name: { en: "Adventurer's Guild", pt: 'Guilda dos Aventureiros' },
    x: 74.5,
    y: 15.8,
    villagerHint: {
      en: 'East of The Mines cave entrance above Mountain Lake.',
      pt: 'A leste da entrada das Minas, acima do Lago da Montanha.',
    },
    fishHint: {
      en: 'Mountain Lake shore sits directly south of the Guild.',
      pt: 'A margem do Lago da Montanha fica logo ao sul da Guilda.',
    },
  },
  mountain_lake: {
    id: 'mountain_lake',
    region: 'mountain',
    name: { en: 'Mountain Lake', pt: 'Lago da Montanha' },
    x: 71.5,
    y: 23.0,
    villagerHint: {
      en: 'Scenic lake outside The Mines & Adventurer’s Guild; Sebastian often smokes here after 6:30 PM.',
      pt: 'Lago em frente às Minas; Sebastian costuma ficar na margem após as 18:30.',
    },
    fishHint: {
      en: 'Large mountain lake below the Mines. For Legend, cast directly near the submerged log at Fishing Lv 10 in Rain.',
      pt: 'Lago da Montanha abaixo das Minas. Para a Lenda, lance perto do tronco submerso na chuva (Pesca Nv 10).',
    },
  },
  bus_stop: {
    id: 'bus_stop',
    region: 'bus_stop',
    name: { en: 'Bus Stop', pt: 'Ponto de Ônibus' },
    x: 42.2,
    y: 32.5,
    villagerHint: {
      en: 'Directly east of the Farm. Pam stands beside the bus from 10:10 AM – 5:00 PM if the Bus is repaired.',
      pt: 'Logo a leste da Fazenda. Pam fica ao lado do ônibus das 10:10 às 17:00 se o ônibus estiver reparado.',
    },
    fishHint: {
      en: 'Path connects the Farm straight into Pelican Town center.',
      pt: 'Caminho que liga a Fazenda diretamente ao centro da Vila Pelicanos.',
    },
  },
  community_center: {
    id: 'community_center',
    region: 'town',
    name: { en: 'Community Center', pt: 'Centro Comunitário' },
    x: 56.5,
    y: 36.2,
    villagerHint: {
      en: 'North end of Pelican Town above the fountain; once restored, villagers gather here on specific weekdays.',
      pt: 'Extremo norte da Vila Pelicanos acima da fonte; após restaurado, vários aldeões o visitam em dias específicos.',
    },
    fishHint: {
      en: 'North of Pelican Town Plaza.',
      pt: 'Ao norte da Praça da Vila Pelicanos.',
    },
  },
  town_fountain: {
    id: 'town_fountain',
    region: 'town',
    name: { en: 'Town Fountain & Playground', pt: 'Fonte da Vila e Parquinho' },
    x: 56.5,
    y: 41.2,
    villagerHint: {
      en: 'Fountain square & playground between Community Center and Pierre’s; popular afternoon gathering spot.',
      pt: 'Praça da fonte e parquinho entre o Centro Comunitário e o Armazém do Pierre.',
    },
    fishHint: {
      en: 'Decorative fountain north of Pierre’s General Store.',
      pt: 'Fonte decorativa ao norte do Armazém do Pierre.',
    },
  },
  pierres_store: {
    id: 'pierres_store',
    region: 'town',
    name: { en: "Pierre's General Store", pt: 'Armazém do Pierre' },
    x: 59.0,
    y: 46.8,
    villagerHint: {
      en: 'North side of Town Square. Pierre, Caroline, and Abigail live here; open 9 AM–5 PM (closed Wed until CC done).',
      pt: 'Lado norte da Praça da Vila. Pierre, Caroline e Abigail moram aqui (abre 09:00–17:00).',
    },
    fishHint: {
      en: 'Central Pelican Town plaza just north of Town River.',
      pt: 'Praça central da Vila Pelicanos, ao norte do Rio da Vila.',
    },
  },
  harveys_clinic: {
    id: 'harveys_clinic',
    region: 'town',
    name: { en: "Harvey's Clinic", pt: 'Clínica do Harvey' },
    x: 56.5,
    y: 46.8,
    villagerHint: {
      en: 'West side of Pierre’s building on Town Square. Harvey works here; villagers visit on their scheduled checkup days.',
      pt: 'Lado esquerdo do Armazém do Pierre na praça. Harvey atende aqui e os aldeões vêm nos dias de consulta.',
    },
    fishHint: {
      en: 'West side of Pelican Town Square.',
      pt: 'Lado oeste da Praça da Vila Pelicanos.',
    },
  },
  stardrop_saloon: {
    id: 'stardrop_saloon',
    region: 'town',
    name: { en: 'The Stardrop Saloon', pt: 'Saloon Fruta Estrelar' },
    x: 58.5,
    y: 52.8,
    villagerHint: {
      en: 'Center of town south of Pierre’s. Gus runs the bar; many villagers gather here evenings and Fridays.',
      pt: 'Centro da vila ao sul do Pierre. Gus trabalha aqui; vários aldeões se reúnem à noite e às sextas.',
    },
    fishHint: {
      en: 'Center of Pelican Town, steps away from the Town River bridge.',
      pt: 'Centro da Vila Pelicanos, a poucos passos da ponte do Rio da Vila.',
    },
  },
  river_road_1: {
    id: 'river_road_1',
    region: 'town',
    name: { en: '1 River Road (Alex / Evelyn / George)', pt: 'Rua do Rio, 1 (Alex / Evelyn / George)' },
    x: 64.0,
    y: 49.5,
    villagerHint: {
      en: 'East of Town Square above the river path. Home of Evelyn, George, and Alex.',
      pt: 'A leste da Praça da Vila. Casa de Evelyn, George e Alex.',
    },
    fishHint: {
      en: 'Right beside the Town River north bridge.',
      pt: 'Ao lado da ponte norte do Rio da Vila.',
    },
  },
  willow_lane_1: {
    id: 'willow_lane_1',
    region: 'town',
    name: { en: '1 Willow Lane (Jodi / Kent / Sam / Vincent)', pt: 'Alameda do Salgueiro, 1' },
    x: 50.8,
    y: 58.0,
    villagerHint: {
      en: 'Southwest house in Pelican Town near the Cindersap exit. Jodi, Sam, Vincent, and Kent (Year 2) live here.',
      pt: 'Casa a sudoeste da Vila Pelicanos, perto da saída para a Floresta. Casa de Jodi, Sam, Vincent e Kent.',
    },
    fishHint: {
      en: 'West bank of the Town River inside Pelican Town.',
      pt: 'Margem oeste do Rio da Vila dentro da Vila Pelicanos.',
    },
  },
  willow_lane_2: {
    id: 'willow_lane_2',
    region: 'town',
    name: { en: '2 Willow Lane (Emily / Haley)', pt: 'Alameda do Salgueiro, 2' },
    x: 54.0,
    y: 59.5,
    villagerHint: {
      en: 'House south of Town Square beside 1 Willow Lane. Emily & Haley’s home.',
      pt: 'Casa ao sul da Praça da Vila ao lado da Alameda do Salgueiro, 1. Residência de Emily e Haley.',
    },
    fishHint: {
      en: 'Just west of the southern Town River banks.',
      pt: 'Logo a oeste das margens sul do Rio da Vila.',
    },
  },
  mayors_manor: {
    id: 'mayors_manor',
    region: 'town',
    name: { en: "Mayor's Manor", pt: 'Mansão do Prefeito' },
    x: 63.8,
    y: 58.5,
    villagerHint: {
      en: 'South of 1 River Road across from Willow Lane. Mayor Lewis lives and keeps the town ledger here.',
      pt: 'Ao sul da Rua do Rio, 1. Residência do Prefeito Lewis.',
    },
    fishHint: {
      en: 'Overlooks the central Town River.',
      pt: 'Fica em frente ao trecho central do Rio da Vila.',
    },
  },
  penny_trailer: {
    id: 'penny_trailer',
    region: 'town',
    name: { en: 'Trailer (East of Town)', pt: 'Trailer (Leste da Vila)' },
    x: 66.4,
    y: 53.5,
    villagerHint: {
      en: 'Parked east of Town Square by the river bridge. Home of Pam and Penny.',
      pt: 'Estacionado a leste da Praça da Vila, perto da ponte do rio. Casa de Pam e Penny.',
    },
    fishHint: {
      en: 'Right beside the eastern Town River bank.',
      pt: 'Logo ao lado da margem leste do Rio da Vila.',
    },
  },
  jojamart: {
    id: 'jojamart',
    region: 'town',
    name: { en: 'JojaMart / Movie Theater', pt: 'Mercado Joja / Cinema' },
    x: 72.5,
    y: 45.8,
    villagerHint: {
      en: 'East side of the Town River north of the Blacksmith; becomes the Movie Theater after Community Center & Missing Bundle.',
      pt: 'Margem leste do Rio da Vila ao norte do Ferreiro; vira o Cinema após o Centro Comunitário e o Conjunto Perdido.',
    },
    fishHint: {
      en: 'East bank of the Town River near the northern footbridge.',
      pt: 'Margem leste do Rio da Vila perto da ponte norte.',
    },
  },
  blacksmith: {
    id: 'blacksmith',
    region: 'town',
    name: { en: 'Blacksmith (Clint)', pt: 'Ferreiro (Clint)' },
    x: 71.5,
    y: 55.5,
    villagerHint: {
      en: 'East across the river bridge south of JojaMart. Clint opens 9 AM–4 PM (breaks Geodes & upgrades tools).',
      pt: 'A leste da ponte do rio. Clint abre das 09:00 às 16:00 para abrir geodos e melhorar ferramentas.',
    },
    fishHint: {
      en: 'East side of Town River near the southern bridge.',
      pt: 'Margem leste do Rio da Vila perto da ponte sul.',
    },
  },
  museum_library: {
    id: 'museum_library',
    region: 'town',
    name: { en: 'Museum, Library & Ice Cream Stand', pt: 'Museu, Biblioteca e Sorveteria' },
    x: 74.0,
    y: 58.2,
    villagerHint: {
      en: 'Southeast corner of Pelican Town across the bridge; Penny tutors Jas & Vincent here Tue/Wed/Fri and Alex runs the Ice Cream Stand in Summer afternoons.',
      pt: 'Sudeste da Vila Pelicanos após a ponte; Penny dá aulas a Jas e Vincent (Ter/Qua/Sex) e Alex trabalha na sorveteria no Verão.',
    },
    fishHint: {
      en: 'Just east of the southern Town River bridge.',
      pt: 'Logo a leste da ponte sul do Rio da Vila.',
    },
  },
  town_river: {
    id: 'town_river',
    region: 'town',
    name: { en: 'Town / Forest River', pt: 'Rio da Vila / Floresta' },
    x: 67.5,
    y: 57.5,
    villagerHint: {
      en: 'River winding through east Pelican Town down into Cindersap Forest.',
      pt: 'Rio que atravessa o leste da Vila Pelicanos em direção à Floresta Cinzaseiva.',
    },
    fishHint: {
      en: 'Cast anywhere along Pelican Town River or Cindersap Forest River. North plank bridge near JojaMart spawns Angler (Fall, Lv 3).',
      pt: 'Lance no Rio da Vila ou da Floresta. A ponte de madeira ao norte perto do Joja gera o Tamboril (Outono, Nv 3).',
    },
  },
  angler_bridge: {
    id: 'angler_bridge',
    region: 'town',
    name: { en: 'Town River (North Plank Bridge)', pt: 'Rio da Vila (Ponte Norte)' },
    x: 69.5,
    y: 40.5,
    villagerHint: {
      en: 'Small wooden footbridge north of JojaMart / Movie Theater leading up toward the Mountain.',
      pt: 'Pequena ponte de madeira ao norte do Mercado Joja em direção à Montanha.',
    },
    fishHint: {
      en: 'Stand on or cast north from the wooden plank bridge north of JojaMart in Fall (Fishing Lv 3+) for the Legendary Angler.',
      pt: 'Pesque da ponte de madeira ao norte do Mercado Joja no Outono (Pesca Nv 3+) para capturar o Tamboril.',
    },
  },
  marnies_ranch: {
    id: 'marnies_ranch',
    region: 'forest',
    name: { en: "Marnie's Ranch", pt: 'Rancho da Marnie' },
    x: 34.8,
    y: 56.8,
    villagerHint: {
      en: 'Northeast Cindersap Forest directly south of the Farm exit. Marnie, Shane, and Jas live here.',
      pt: 'Nordeste da Floresta Cinzaseiva, logo abaixo da saída sul da Fazenda. Casa de Marnie, Shane e Jas.',
    },
    fishHint: {
      en: 'Just north of the Cindersap Forest pond.',
      pt: 'Logo ao norte do lago da Floresta Cinzaseiva.',
    },
  },
  leahs_cottage: {
    id: 'leahs_cottage',
    region: 'forest',
    name: { en: "Leah's Cottage", pt: 'Cabana da Leah' },
    x: 38.5,
    y: 61.8,
    villagerHint: {
      en: 'South of Marnie’s Ranch beside the Forest River. Leah sculpts here in the mornings.',
      pt: 'Ao sul do Rancho da Marnie, perto do rio da floresta. Leah costuma esculpir aqui pela manhã.',
    },
    fishHint: {
      en: 'Steps away from the Forest River & Arrowhead Island bridge.',
      pt: 'A poucos passos do Rio da Floresta e da ponte da Ilha Ponta de Flecha.',
    },
  },
  forest_pond: {
    id: 'forest_pond',
    region: 'forest',
    name: { en: 'Forest Pond', pt: 'Lago da Floresta' },
    x: 24.0,
    y: 64.5,
    villagerHint: {
      en: 'Large pond in central Cindersap Forest south of the Farm.',
      pt: 'Grande lago no centro da Floresta Cinzaseiva ao sul da Fazenda.',
    },
    fishHint: {
      en: 'Large pond southwest of Marnie’s Ranch — home to Midnight Carp & Walleye.',
      pt: 'Lago a sudoeste do Rancho da Marnie — lar da Carpa da Meia-noite e Picão-verde.',
    },
  },
  secret_woods: {
    id: 'secret_woods',
    region: 'forest',
    name: { en: 'Secret Woods', pt: 'Bosque Secreto' },
    x: 11.5,
    y: 52.0,
    villagerHint: {
      en: 'Northwest corner of Cindersap Forest blocked by a Large Log (requires Steel Axe).',
      pt: 'Canto noroeste da Floresta Cinzaseiva atrás de um tronco grande (requer Machado de Aço).',
    },
    fishHint: {
      en: 'Forest pond inside Secret Woods (west edge of Cindersap Forest, requires Steel Axe). Best spot for Woodskip!',
      pt: 'Lago dentro do Bosque Secreto (borda oeste da Floresta, requer Machado de Aço). Melhor lugar para Pula-madeira!',
    },
  },
  wizards_tower: {
    id: 'wizards_tower',
    region: 'forest',
    name: { en: "Wizard's Tower", pt: 'Torre do Feiticeiro' },
    x: 18.0,
    y: 59.2,
    villagerHint: {
      en: 'Far west side of Cindersap Forest, south of the Secret Woods entrance. Wizard stays inside all day.',
      pt: 'Extremo oeste da Floresta Cinzaseiva, ao sul do Bosque Secreto. O Feiticeiro permanece lá o dia todo.',
    },
    fishHint: {
      en: 'East of the tower lies the Forest Pond and south leads to the Waterfall Pool.',
      pt: 'A leste da torre fica o Lago da Floresta e ao sul a Base da Cachoeira.',
    },
  },
  waterfall_pool: {
    id: 'waterfall_pool',
    region: 'forest',
    name: { en: 'Cindersap Forest (Waterfall Pool)', pt: 'Floresta Cinzaseiva (Base da Cachoeira)' },
    x: 28.5,
    y: 83.0,
    villagerHint: {
      en: 'Southern cliff waterfall near the Mouse’s Hat Shop.',
      pt: 'Cachoeira no penhasco sul perto da loja de chapéus do Rato.',
    },
    fishHint: {
      en: 'Cast at the bottom of the waterfall in south Cindersap Forest near the Hat Mouse house to catch Goby (1.6).',
      pt: 'Lance na base da cachoeira ao sul da Floresta Cinzaseiva (perto da casa do Rato) para pescar o Góbio (1.6).',
    },
  },
  arrowhead_island: {
    id: 'arrowhead_island',
    region: 'forest',
    name: { en: 'Arrowhead Island (South Tip)', pt: 'Ilha Ponta de Flecha (Ponta Sul)' },
    x: 29.8,
    y: 74.0,
    villagerHint: {
      en: 'Small river island south of Leah’s Cottage in Cindersap Forest.',
      pt: 'Pequena ilha no rio ao sul da Cabana da Leah na Floresta Cinzaseiva.',
    },
    fishHint: {
      en: 'Walk across the wooden bridges south of Leah’s Cottage to the very southern tip of Arrowhead Island in Winter (Fishing Lv 6+) for Glacierfish.',
      pt: 'Atravesse as pontes ao sul da Cabana da Leah até a ponta sul da ilha no Inverno (Pesca Nv 6+) para o Peixe-Geleira.',
    },
  },
  the_sewers: {
    id: 'the_sewers',
    region: 'sewers',
    name: { en: 'The Sewers', pt: 'Os Esgotos' },
    x: 36.8,
    y: 84.5,
    villagerHint: {
      en: 'Enter via the manhole in south Pelican Town or the Cindersap Forest grate (requires Rusty Key from 60 Museum donations). Krobus runs the shop inside.',
      pt: 'Entre pelo bueiro ao sul da Vila ou pela grade na Floresta (requer Chave Enferrujada com 60 doações no Museu). Krobus fica lá dentro.',
    },
    fishHint: {
      en: 'Dark sewer canal inside The Sewers (unlocked with Rusty Key) — home to Carp and Legendary Mutant Carp.',
      pt: 'Canal dos Esgotos (requer Chave Enferrujada) — único local da Carpa Mutante.',
    },
  },
  fish_shop: {
    id: 'fish_shop',
    region: 'beach',
    name: { en: 'Fish Shop (The Beach)', pt: 'Peixaria (A Praia)' },
    x: 68.5,
    y: 85.0,
    villagerHint: {
      en: 'Wooden shop on the main Beach pier. Willy sells tackle & bait (9 AM–5 PM) and maintains the Ginger Island boat.',
      pt: 'Loja no píer principal da Praia. Willy vende iscas (09:00–17:00) e opera o barco para a Ilha Gengibre.',
    },
    fishHint: {
      en: 'Cast from the main wooden docks right outside Willy’s Fish Shop into the Ocean.',
      pt: 'Pesque dos píeres de madeira em frente à Peixaria do Willy no Oceano.',
    },
  },
  elliotts_cabin: {
    id: 'elliotts_cabin',
    region: 'beach',
    name: { en: "Elliott's Cabin (The Beach)", pt: 'Cabana do Elliott (Praia)' },
    x: 70.0,
    y: 77.5,
    villagerHint: {
      en: 'Small beach cabin north of the main pier. Elliott writes inside in the mornings and visits the bridge/saloon later.',
      pt: 'Cabana na areia ao norte do píer principal. Elliott escreve pela manhã e passeia pela ponte.',
    },
    fishHint: {
      en: 'Sandy northern coastline of The Beach outside Elliott’s Cabin.',
      pt: 'Trecho norte da areia da Praia em frente à Cabana do Elliott.',
    },
  },
  ocean_beach: {
    id: 'ocean_beach',
    region: 'beach',
    name: { en: 'The Beach & Night Market', pt: 'A Praia e Mercado Noturno' },
    x: 67.0,
    y: 92.5,
    villagerHint: {
      en: 'Pelican Town’s southern coastline & piers (also hosts the Night Market on Winter 15–17).',
      pt: 'Litoral sul e píeres da Vila Pelicanos (também recebe o Mercado Noturno em 15–17 de Inverno).',
    },
    fishHint: {
      en: 'Cast into deep ocean water from any Beach dock or sandy shore.',
      pt: 'Lance em águas profundas a partir de qualquer píer ou areia da Praia.',
    },
  },
  east_pier: {
    id: 'east_pier',
    region: 'beach',
    name: { en: 'Ocean (East Pier / Tide Pools)', pt: 'Oceano (Píer Leste)' },
    x: 77.5,
    y: 86.5,
    villagerHint: {
      en: 'Eastern tide pools across the small plank bridge (repair with 300 Wood).',
      pt: 'Poças de maré a leste da ponte de madeira (conserte com 300 Madeiras).',
    },
    fishHint: {
      en: 'Cross the repaired bridge (300 Wood) to the Tide Pools and fish off the easternmost pier in Summer (Fishing Lv 5+) for Crimsonfish.',
      pt: 'Atravesse a ponte consertada (300 Madeiras) e lance da ponta do píer leste no Verão (Pesca Nv 5+) para o Peixe-Carmesim.',
    },
  },
  night_market_sub: {
    id: 'night_market_sub',
    region: 'beach',
    name: { en: 'Night Market Submarine', pt: 'Submarino do Mercado Noturno' },
    x: 63.6,
    y: 86.2,
    villagerHint: {
      en: 'Docked off the far-left Beach pier during the Winter 15–17 Night Market (5 PM–2 AM).',
      pt: 'Atracado no píer esquerdo da Praia durante o Mercado Noturno (15–17 de Inverno).',
    },
    fishHint: {
      en: 'Enter the Submarine at the Night Market (Winter 15–17, 5 PM–2 AM, 1,000g per dive) to catch Blobfish, Midnight Squid, and Spook Fish.',
      pt: 'Entre no Submarino durante o Mercado Noturno (Inv 15–17, 17:00–02:00, 1.000g) para pescar o Peixe-bolha.',
    },
  },
  ginger_jungle: {
    id: 'ginger_jungle',
    region: 'ginger_island',
    name: { en: 'Ginger Island (Jungle Treehouse)', pt: 'Ilha Gengibre (Casa na Árvore)' },
    x: 93.2,
    y: 88.5,
    gingerCoords: { x: 66.5, y: 46.5 },
    villagerHint: {
      en: 'Leo lives in the Jungle Treehouse on east Ginger Island until moving to the Mountain near Linus at 6 hearts.',
      pt: 'Leo vive na Casa na Árvore a leste da Ilha Gengibre até se mudar para a Montanha aos 6 corações.',
    },
    fishHint: {
      en: 'Jungle path east of Ginger Island South.',
      pt: 'Trilha da selva a leste da Praia Sul da Ilha Gengibre.',
    },
  },
  ginger_resort: {
    id: 'ginger_resort',
    region: 'ginger_island',
    name: { en: 'Ginger Island (Beach Resort)', pt: 'Ilha Gengibre (Resort da Praia)' },
    x: 91.5,
    y: 90.8,
    gingerCoords: { x: 52.0, y: 69.0 },
    villagerHint: {
      en: 'Once unlocked with 20 Golden Walnuts, villagers can randomly take Willy’s ferry here until 6:00 PM (never on Festival or checkup days).',
      pt: 'Após desbloquear com 20 Nozes Douradas, aldeões podem pegar o barco do Willy até as 18:00 (nunca em festivais ou dia de consulta).',
    },
    fishHint: {
      en: 'Sandy South Beach beside the Beach Resort.',
      pt: 'Praia Sul ao lado do Resort da Ilha.',
    },
  },
  ginger_island_shore: {
    id: 'ginger_island_shore',
    region: 'ginger_island',
    name: { en: 'Ginger Island (Shore & River)', pt: 'Ilha Gengibre (Costa e Rio)' },
    x: 92.2,
    y: 91.5,
    gingerCoords: { x: 48.0, y: 72.5 },
    villagerHint: {
      en: 'Willy’s boat arrives at the Ginger Island South docks once repaired.',
      pt: 'O barco do Willy atraca no píer sul da Ilha Gengibre após ser consertado.',
    },
    fishHint: {
      en: 'Cast from Ginger Island’s south/west ocean beaches or Island North/West river & pond.',
      pt: 'Pesque nas praias ao sul/oeste da Ilha Gengibre ou no rio e lago da Ilha.',
    },
  },
  ginger_pirate_cove: {
    id: 'ginger_pirate_cove',
    region: 'ginger_island',
    name: { en: 'Ginger Island (Pirate Cove)', pt: 'Ilha Gengibre (Enseada Pirata)' },
    x: 95.0,
    y: 92.0,
    gingerCoords: { x: 64.5, y: 67.5 },
    villagerHint: {
      en: 'Hidden sea cave southeast of Island South Beach (unlock Beach Resort first).',
      pt: 'Caverna escondida a sudeste da Praia Sul da Ilha Gengibre (após desbloquear o Resort).',
    },
    fishHint: {
      en: 'Fish inside the hidden Pirate Cove cave on the far east shore of Ginger Island South (exclusive Stingray location).',
      pt: 'Pesque dentro da caverna da Enseada Pirata a leste da Praia Sul da Ilha Gengibre (único local da Arraia).',
    },
  },
  volcano_caldera: {
    id: 'volcano_caldera',
    region: 'ginger_island',
    name: { en: 'Volcano Caldera (Floor 10)', pt: 'Caldeira do Vulcão (Andar 10)' },
    x: 92.5,
    y: 85.5,
    gingerCoords: { x: 53.8, y: 24.5 },
    villagerHint: {
      en: 'Summit of the Volcano Dungeon on Ginger Island North containing the Forge.',
      pt: 'Topo da Masmorra do Vulcão ao norte da Ilha Gengibre onde fica a Forja.',
    },
    fishHint: {
      en: 'Lava lake at the top of the Volcano Dungeon (Floor 10 Forge) — easiest Lava Eel spawn rate!',
      pt: 'Lago de lava no topo do Vulcão (Andar 10, Forja) — maior chance de pescar Enguia de Lava!',
    },
  },
};

const SEASONS_ORDER: Season[] = ['spring', 'summer', 'fall', 'winter'];

function resolveSpot(spotId: string, homeSpotId: string): MapLocationSpot {
  return MAP_SPOTS[spotId] ?? MAP_SPOTS[homeSpotId] ?? MAP_SPOTS.pierres_store;
}

function hydrateScheduleBlock(block: WikiScheduleBlock, homeSpotId: string): WikiScheduleBlockView {
  return {
    day: block.day,
    isDesert: block.isDesert,
    primarySpot: resolveSpot(block.primarySpotId, homeSpotId),
    title: block.title,
    steps: block.steps.map((step) => ({
      time: step.time,
      spot: resolveSpot(step.spotId, homeSpotId),
      text: step.text,
    })),
  };
}

export function doesVillagerGoToDesert(villager: Villager): boolean {
  const profile = VILLAGER_WIKI_SCHEDULES[villager.id];
  if (!profile) return false;
  return SEASONS_ORDER.some((season) => {
    const s = profile.seasons[season];
    return [...s.specificDays, ...s.conditions, ...s.regularSchedule].some((item) =>
      Boolean(item.isDesert),
    );
  });
}

export function getVillagerSeasonalSchedule(villager: Villager): VillagerSeasonalSchedule[] {
  const profile = VILLAGER_WIKI_SCHEDULES[villager.id];
  if (!profile) {
    const fallbackSpot = MAP_SPOTS.pierres_store;
    return SEASONS_ORDER.map((season) => ({
      season,
      specificDays: [],
      conditions: [],
      regularSchedule: [
        {
          primarySpot: fallbackSpot,
          title: { en: 'Regular Schedule', pt: 'Horário Normal' },
          steps: [
            {
              time: { en: '6:00 AM', pt: '06:00' },
              spot: fallbackSpot,
              text: villager.location,
            },
          ],
        },
      ],
    }));
  }

  return SEASONS_ORDER.map((season) => {
    const rawSeason = profile.seasons[season];
    const specificDays = [...rawSeason.specificDays]
      .sort((a, b) => (a.day ?? 99) - (b.day ?? 99))
      .map((blk) => hydrateScheduleBlock(blk, profile.homeSpotId));

    const conditions = rawSeason.conditions.map((blk) =>
      hydrateScheduleBlock(blk, profile.homeSpotId),
    );

    const regularSchedule = rawSeason.regularSchedule.map((blk) =>
      hydrateScheduleBlock(blk, profile.homeSpotId),
    );

    return {
      season,
      specificDays,
      conditions,
      regularSchedule,
    };
  });
}

export function getVillagerScheduleSpots(villager: Villager): VillagerMapSpotEntry[] {
  const profile = VILLAGER_WIKI_SCHEDULES[villager.id];
  if (!profile) {
    return [
      {
        spot: MAP_SPOTS.pierres_store,
        isHome: true,
        condition: { en: 'Pelican Town', pt: 'Vila Pelicanos' },
        schedule: villager.location,
      },
    ];
  }

  const seasonal = getVillagerSeasonalSchedule(villager);
  const allBlocks = seasonal.flatMap((s) => [
    ...s.regularSchedule,
    ...s.conditions,
    ...s.specificDays,
  ]);
  const entries: VillagerMapSpotEntry[] = [];
  const seen = new Set<string>();

  for (const spotId of profile.spotsOrder) {
    if (seen.has(spotId)) continue;
    const spot = MAP_SPOTS[spotId];
    if (!spot) continue;
    seen.add(spotId);
    const matchingBlock = allBlocks.find(
      (blk) => blk.primarySpot.id === spotId || blk.steps.some((st) => st.spot.id === spotId),
    );
    const matchingStep = matchingBlock?.steps.find((st) => st.spot.id === spotId);
    const isDesert = spot.region === 'desert';
    entries.push({
      spot,
      isHome: spotId === profile.homeSpotId,
      isDesert,
      condition: matchingBlock?.title ?? MAP_REGION_LABELS[spot.region],
      schedule: matchingStep?.text ?? spot.villagerHint,
    });
  }

  return entries;
}

export function getVillagerMapSpotIds(villager: Villager): string[] {
  return getVillagerScheduleSpots(villager).map((e) => e.spot.id);
}

export function getVillagerMapLocations(villager: Villager): MapLocationSpot[] {
  return getVillagerScheduleSpots(villager).map((e) => e.spot);
}

function mapFishLocationTextToSpotIds(enLocation: string): string[] {
  const lower = enLocation.toLowerCase();
  if (lower.includes('waterfall pool')) return ['waterfall_pool'];
  if (lower.includes('arrowhead island')) return ['arrowhead_island'];
  if (lower.includes('north plank bridge')) return ['angler_bridge'];
  if (lower.includes('east pier')) return ['east_pier'];
  if (lower.includes('night market submarine')) return ['night_market_sub'];
  if (lower.includes('pirate cove')) return ['ginger_pirate_cove'];
  if (lower.includes('volcano caldera')) return ['volcano_caldera'];
  if (lower.includes('ginger island')) return ['ginger_island_shore'];
  if (lower.includes('secret woods')) return ['secret_woods'];
  if (lower.includes('forest pond')) return ['forest_pond'];
  if (lower.includes('mountain lake')) return ['mountain_lake'];
  if (lower.includes('the mines')) return ['the_mines'];
  if (lower.includes('calico desert')) return ['desert_pond'];
  if (lower.includes('witch')) return ['witch_swamp'];
  if (lower.includes('sewers')) return ['the_sewers'];
  if (lower.includes('ocean')) return ['ocean_beach'];
  if (lower.includes('river')) return ['town_river'];
  return ['town_river'];
}

export function getFishMapLocations(fish: Fish): MapLocationSpot[] {
  const seen = new Set<string>();
  const spots: MapLocationSpot[] = [];

  for (const loc of fish.locations) {
    for (const id of mapFishLocationTextToSpotIds(loc.en)) {
      if (!seen.has(id) && MAP_SPOTS[id]) {
        seen.add(id);
        spots.push(MAP_SPOTS[id]);
      }
    }
  }

  return spots;
}
