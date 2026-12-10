import type { Fish, LocalizedText, Villager } from '../types/stardew';
import { BUNDLE_ROOMS } from './bundles';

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
      en: 'Calico Desert plaza & Desert Festival grounds (accessible by Bus after completing the Vault Room).',
      pt: 'Área do Deserto Calico e Festival do Deserto (acessível de ônibus após concluir a sala Cofre).',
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
      en: 'Inside the Oasis shop at the southwest corner of Calico Desert (take the Bus after repairing the Vault).',
      pt: 'Dentro da loja Oásis no canto sudoeste do Deserto Calico (pegue o ônibus após concluir o Cofre).',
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
      en: 'Directly east of the Farm. Pam stands beside the bus from 10:10 AM – 5:00 PM once the Vault is restored.',
      pt: 'Logo a leste da Fazenda. Pam fica ao lado do ônibus das 10:10 às 17:00 após restaurar o Cofre.',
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

export function isBusBundleCompleted(checkedItems: Record<string, boolean>): boolean {
  const vaultRoom = BUNDLE_ROOMS.find((room) => room.id === 'vault');
  if (!vaultRoom) return false;
  return vaultRoom.bundles.every((bundle) => {
    const count = bundle.items.filter((item) => Boolean(checkedItems[item.id])).length;
    return count >= bundle.requiredCount;
  });
}

interface RawScheduleDef {
  spotId: string;
  isHome?: boolean;
  isDesert?: boolean;
  condition: LocalizedText;
  schedule: LocalizedText;
}

function entry(
  spotId: string,
  condition: LocalizedText,
  schedule: LocalizedText,
  flags: { isHome?: boolean; isDesert?: boolean } = {},
): RawScheduleDef {
  return { spotId, condition, schedule, ...flags };
}

function desertFestivalEntry(daysPt: string, daysEn: string, extra?: LocalizedText): RawScheduleDef {
  return entry(
    'calico_desert',
    {
      en: `Desert Festival (${daysEn})`,
      pt: `Festival do Deserto (${daysPt})`,
    },
    {
      en: `Takes the Bus to Calico Desert on ${daysEn} (10:00 AM–late) for the 1.6 Desert Festival${extra ? ` — ${extra.en}` : ''}. Also may randomly host a Villager Shop booth any day (12:00 PM–12:00 AM).`,
      pt: `Pega o ônibus para o Deserto Calico em ${daysPt} (10:00–madrugada) no Festival do Deserto (1.6)${extra ? ` — ${extra.pt}` : ''}. Também pode ser sorteado(a) para ter barraca própria em qualquer dia (12:00–00:00).`,
    },
    { isDesert: true },
  );
}

const RESORT_COND: LocalizedText = {
  en: 'Ginger Island Resort (Unlocked)',
  pt: 'Resort da Ilha Gengibre (Desbloqueado)',
};

function resortEntry(note?: LocalizedText): RawScheduleDef {
  return entry(
    'ginger_resort',
    RESORT_COND,
    {
      en: `May randomly visit the Beach Resort until 6:00 PM once repaired with 20 Golden Walnuts${note ? ` (${note.en})` : ''}. Never visits on Festivals or Clinic checkup days.`,
      pt: `Pode visitar aleatoriamente o Resort da Ilha até as 18:00 após consertar com 20 Nozes Douradas${note ? ` (${note.pt})` : ''}. Nunca vai em festivais ou dias de consulta médica.`,
    },
  );
}

const VILLAGER_SCHEDULES: Record<string, RawScheduleDef[]> = {
  abigail: [
    entry('pierres_store', { en: 'Home · Mornings / Wed', pt: 'Casa · Manhãs / Qua' }, { en: 'In her room or store aisles 9:00 AM–1:00 PM; stays home on Wednesdays (unless CC is restored) and rainy mornings.', pt: 'No quarto ou nos corredores da loja das 09:00 às 13:00; fica em casa às Quartas (antes do CC) e manhãs de chuva.' }, { isHome: true }),
    entry('town_river', { en: 'Mon / Tue / Thu / Sat Afternoons', pt: 'Tardes Seg / Ter / Qui / Sáb' }, { en: 'Walks to the bridge east of Pierre’s (1:00 PM–5:00 PM) or visits JojaMart/graveyard in afternoon.', pt: 'Caminha até a ponte a leste do Pierre (13:00–17:00) ou passa pelo cemitério à tarde.' }),
    entry('stardrop_saloon', { en: 'Fridays 3:00 PM & Rainy Afternoons', pt: 'Sextas 15:00 e Chuva à tarde' }, { en: 'Hangs out at the Stardrop Saloon with Sam & Sebastian on Fridays (3:00 PM–9:00 PM) and rainy afternoons.', pt: 'Fica no Saloon Fruta Estrelar com Sam e Sebastian às Sextas (15:00–21:00) e tardes de chuva.' }),
    entry('museum_library', { en: 'Wednesdays 12:00 PM–5:00 PM', pt: 'Quartas 12:00–17:00' }, { en: 'Visits the Museum / Library on Wednesday afternoons (and rainy mornings/evenings on occasion).', pt: 'Visita o Museu / Biblioteca nas tardes de Quarta-feira.' }),
    entry('carpenter_shop', { en: 'Sundays & Wizards Tower path', pt: 'Domingos à tarde' }, { en: 'Walks north toward Carpenter’s Shop / Mountain Lake on Sunday afternoons (1:30 PM–5:00 PM).', pt: 'Sobe em direção à Carpintaria / Lago da Montanha nas tardes de Domingo (13:30–17:00).' }),
    entry('harveys_clinic', { en: 'Spring 4 (Checkup)', pt: 'Primavera 4 (Consulta)' }, { en: 'Has her annual checkup at Harvey’s Clinic on Spring 4 (12:30 PM–4:30 PM).', pt: 'Tem consulta médica na Clínica do Harvey em Primavera 4 (12:30–16:30).' }),
    entry('ocean_beach', { en: 'Night Market (Winter 15)', pt: 'Mercado Noturno (Inv 15)' }, { en: 'Visits the Night Market beach on Winter 15 (4:30 PM–11:30 PM).', pt: 'Visita a praia do Mercado Noturno em Inverno 15 (16:30–23:30).' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  alex: [
    entry('river_road_1', { en: 'Home · Mornings / Fall', pt: 'Casa · Manhãs / Outono' }, { en: 'Stands by the tree/fence outside his house tossing his gridball (8:00 AM–5:00 PM in Spring & Fall), or inside during Rain.', pt: 'Fica ao lado de casa jogando bola (08:00–17:00 na Primavera e Outono), ou dentro de casa na chuva.' }, { isHome: true }),
    entry('ocean_beach', { en: 'Summer Mornings & Winter 17', pt: 'Verão Manhãs e Inv 17' }, { en: 'Spends Summer mornings on the Beach (8:00 AM–12:00 PM) and visits Night Market on Winter 17.', pt: 'Passa as manhãs de Verão na Praia (08:00–12:00) e vai ao Mercado Noturno em Inverno 17.' }),
    entry('museum_library', { en: 'Summer Afternoons (Ice Cream)', pt: 'Verão Tardes (Sorveteria)' }, { en: 'Runs the Ice Cream Stand just left of the Museum every Summer afternoon (12:00 PM–5:00 PM) unless raining.', pt: 'Fica na barraca de sorvete à esquerda do Museu todas as tardes de Verão (12:00–17:00), salvo se chover.' }),
    entry('spa_railroad', { en: 'Winter Daily (Gym)', pt: 'Inverno Diário (Spa)' }, { en: 'Works out in the men’s locker room at the Bathhouse/Spa almost every Winter day (9:00 AM–3:00 PM).', pt: 'Treina no vestiário do Spa quase todos os dias de Inverno (09:00–15:00).' }),
    entry('harveys_clinic', { en: 'Summer 16 (Checkup)', pt: 'Verão 16 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Summer 16 (10:30 AM–4:00 PM).', pt: 'Consulta anual na Clínica do Harvey em Verão 16 (10:30–16:00).' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  elliott: [
    entry('elliotts_cabin', { en: 'Home · Mornings & Rain', pt: 'Casa · Manhãs e Chuva' }, { en: 'Writes at his desk inside his Beach cabin in the mornings (until ~11:30 AM) and stays indoors all day when raining.', pt: 'Escreve na mesa de sua cabana na Praia pela manhã (até ~11:30) e fica em casa o dia todo na chuva.' }, { isHome: true }),
    entry('ocean_beach', { en: 'Beach Bridge & Winter 17', pt: 'Ponte da Praia e Inv 17' }, { en: 'Stands on the wooden beach bridge or north of Willy’s shop in afternoons; visits Night Market on Winter 17.', pt: 'Fica na ponte de madeira da praia ou perto da loja do Willy à tarde; vai ao Mercado Noturno em Inverno 17.' }),
    entry('museum_library', { en: 'Tue / Wed / Fri / Sat Afternoons', pt: 'Tardes Ter / Qua / Sex / Sáb' }, { en: 'Reads in the Library / Museum (11:30 AM–5:30 PM on rainy-free Tue/Fri/Fall/Winter days).', pt: 'Lê na Biblioteca / Museu (11:30–17:30 em dias sem chuva de Ter/Sex/Out/Inv).' }),
    entry('pierres_store', { en: 'Thursdays (11:30 AM–5:00 PM)', pt: 'Quintas (11:30–17:00)' }, { en: 'Visits Pierre’s General Store on Thursday afternoons.', pt: 'Visita o Armazém do Pierre nas tardes de Quinta-feira.' }),
    entry('stardrop_saloon', { en: 'Fridays & Sundays (6+ Hearts)', pt: 'Sextas e Domingos' }, { en: 'Visits the Stardrop Saloon in the evening (5:00 PM–11:40 PM) on Fridays/Sundays.', pt: 'Vai ao Saloon Fruta Estrelar à noite (17:00–23:40) às Sextas e Domingos.' }),
    entry('harveys_clinic', { en: 'Summer 9 (Checkup)', pt: 'Verão 9 (Consulta)' }, { en: 'Checkup appointment at Harvey’s Clinic on Summer 9.', pt: 'Consulta na Clínica do Harvey em Verão 9.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  emily: [
    entry('willow_lane_2', { en: 'Home · Mornings / Tue Aerobics', pt: 'Casa · Manhãs' }, { en: 'At 2 Willow Lane sewing or tending her parrot until ~3:30 PM (Tuesdays goes to Caroline’s aerobics class at Pierre’s).', pt: 'Em casa costurando até ~15:30 (às Terças vai à aula de aeróbica no Pierre).' }, { isHome: true }),
    entry('stardrop_saloon', { en: 'Daily Work (4:00 PM–12:30 AM)', pt: 'Trabalho Diário (16:00–00:30)' }, { en: 'Works evening shifts behind the bar at Stardrop Saloon every day except Fridays once the Community Center is restored.', pt: 'Trabalha no Saloon Fruta Estrelar todas as noites (16:00–00:30), exceto Sextas após concluir o CC.' }),
    entry('community_center', { en: 'Fridays (CC Restored)', pt: 'Sextas (CC Restaurado)' }, { en: 'Spends Fridays in the Crafts Room once the Community Center is restored.', pt: 'Passa as Sextas na Sala de Artesanato após o Centro Comunitário ser restaurado.' }),
    entry('harveys_clinic', { en: 'Winter 11 (Checkup)', pt: 'Inverno 11 (Consulta)' }, { en: 'Clinic checkup on Winter 11.', pt: 'Consulta médica na Clínica em Inverno 11.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 15)', pt: 'Mercado Noturno (Inv 15)' }, { en: 'Attends the Night Market on Winter 15.', pt: 'Visita o Mercado Noturno em Inverno 15.' }),
    resortEntry({ en: 'never on Fall 15', pt: 'nunca em Out 15' }),
    entry(
      'calico_oasis',
      { en: 'Fall 15 & Desert Festival (Spr 15–17)', pt: 'Outono 15 e Festival (Prim 15–17)' },
      {
        en: 'Takes the Bus on Fall 15 to spend Sandy’s birthday at the Oasis, AND hosts the Outfit Services booth every day of the Desert Festival (Spring 15–17).',
        pt: 'Pega o ônibus em Outono 15 para visitar o aniversário da Sandy no Oásis e comanda a barraca de Roupas nos 3 dias do Festival do Deserto (Primavera 15–17).',
      },
      { isDesert: true },
    ),
  ],
  haley: [
    entry('willow_lane_2', { en: 'Home · Mornings & Rain', pt: 'Casa · Manhãs e Chuva' }, { en: 'Inside 2 Willow Lane until 11:00 AM and all day when raining.', pt: 'Dentro de casa até 11:00 e o dia inteiro quando chove.' }, { isHome: true }),
    entry('town_fountain', { en: 'Spring/Fall/Winter (11:00 AM–4:30 PM)', pt: 'Prim/Out/Inv (11:00–16:30)' }, { en: 'Stands near the Fountain south of the Community Center on non-rainy Tue–Sun afternoons in Spring, Fall, and Winter.', pt: 'Fica perto da Fonte da Praça das 11:00 às 16:30 de Ter–Dom na Primavera, Outono e Inverno.' }),
    entry('ocean_beach', { en: 'Summer Mornings (10:30 AM–1:30 PM)', pt: 'Verão (10:30–13:30)' }, { en: 'Relaxes at The Beach every sunny Summer morning before visiting the Ice Cream Stand.', pt: 'Fica na Praia nas manhãs ensolaradas de Verão antes de ir à sorveteria.' }),
    entry('museum_library', { en: 'Summer Afternoons (1:30 PM–5:00 PM)', pt: 'Verão Tardes (13:30–17:00)' }, { en: 'Stands by Alex’s Ice Cream Stand near the Museum in Summer afternoons.', pt: 'Fica perto da Sorveteria ao lado do Museu nas tardes de Verão.' }),
    entry('marnies_ranch', { en: 'Mondays (Photo Spot)', pt: 'Segundas (Fotos)' }, { en: 'Walks into Cindersap Forest south of Marnie’s Ranch on Mondays (11:00 AM–4:30 PM) to take photos.', pt: 'Vai para a Floresta ao sul do Rancho da Marnie às Segundas (11:00–16:30) tirar fotos.' }),
    entry('harveys_clinic', { en: 'Winter 9 (Checkup)', pt: 'Inverno 9 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Winter 9.', pt: 'Consulta na Clínica em Inverno 9.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15–16', 'Spring 15–16'),
  ],
  harvey: [
    entry('harveys_clinic', { en: 'Clinic · Mornings / Tue & Thu', pt: 'Clínica · Manhãs / Ter e Qui' }, { en: 'Mans the clinic counter mornings until 12:00 PM (all day Tue/Thu for villager checkups). Goes upstairs at noon on rainy days.', pt: 'Atende no balcão pela manhã até 12:00 (dia todo Ter/Qui para consultas). Sobe para o quarto ao meio-dia na chuva.' }, { isHome: true }),
    entry('town_fountain', { en: 'Mon / Wed / Fri Afternoons', pt: 'Tardes Seg / Qua / Sex' }, { en: 'Takes walks around the Town Fountain & park bench (12:00 PM–5:30 PM).', pt: 'Caminha perto da Fonte da Vila e parque nas tardes (12:00–17:30).' }),
    entry('museum_library', { en: 'Saturdays (1:00 PM–4:30 PM)', pt: 'Sábados (13:00–16:30)' }, { en: 'Reads in the Museum / Library on Saturday afternoons.', pt: 'Lê na Biblioteca / Museu nas tardes de Sábado.' }),
    entry('stardrop_saloon', { en: 'Fri & Rainy Evenings (5:30 PM–10:00 PM)', pt: 'Sex e Chuva (17:30–22:00)' }, { en: 'Has dinner at the Stardrop Saloon on Friday and rainy evenings.', pt: 'Janta no Saloon Fruta Estrelar às Sextas e noites de chuva.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 15)', pt: 'Mercado Noturno (Inv 15)' }, { en: 'Visits the Night Market on Winter 15.', pt: 'Visita o Mercado Noturno em Inverno 15.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15–17', 'Spring 15–17', { en: 'runs Harvey’s Medical Station', pt: 'atende na Estação Médica' }),
  ],
  leah: [
    entry('leahs_cottage', { en: 'Home · Mornings & Rain', pt: 'Casa · Manhãs e Chuva' }, { en: 'Sculpts in her cottage until 12:00 PM (or 4:00 PM when raining).', pt: 'Esculpe em sua cabana até 12:00 (ou 16:00 em dias de chuva).' }, { isHome: true }),
    entry('forest_pond', { en: 'Tue / Wed / Thu / Sun Afternoons', pt: 'Tardes Ter / Qua / Qui / Dom' }, { en: 'Sketches by the Forest River/Pond or north of Marnie’s (and visits the Tide Pools in Summer once the 300-wood beach bridge is repaired).', pt: 'Desenha perto do rio/lago da Floresta (e visita a Praia Leste no Verão após consertar a ponte de 300 madeiras).' }),
    entry('pierres_store', { en: 'Mondays (11:30 AM–5:00 PM)', pt: 'Segundas (11:30–17:00)' }, { en: 'Shops at Pierre’s General Store on Mondays.', pt: 'Faz compras no Armazém do Pierre às Segundas-feiras.' }),
    entry('stardrop_saloon', { en: 'Fri / Sat & Rain (4:00 PM–11:40 PM)', pt: 'Sex / Sáb e Chuva (16:00–23:40)' }, { en: 'Relaxes at the Stardrop Saloon on Friday/Saturday nights and rainy evenings.', pt: 'Fica no Saloon às noites de Sexta, Sábado e dias de chuva.' }),
    entry('harveys_clinic', { en: 'Spring 16 (Checkup)', pt: 'Primavera 16 (Consulta)' }, { en: 'Checkup at Harvey’s Clinic on Spring 16 (10:30 AM–4:00 PM).', pt: 'Consulta na Clínica em Primavera 16 (10:30–16:00).' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  maru: [
    entry('carpenter_shop', { en: 'Home · Mornings / Wed / Fri / Sat', pt: 'Casa · Manhãs / Qua / Sex / Sáb' }, { en: 'Stays in her workshop at Carpenter’s Shop mornings and all rainy days.', pt: 'Fica em sua oficina na Carpintaria pelas manhãs e o dia todo quando chove.' }, { isHome: true }),
    entry('harveys_clinic', { en: 'Tue & Thu Work (8:00 AM–4:30 PM)', pt: 'Trabalho Ter e Qui (08:00–16:30)' }, { en: 'Works as Harvey’s nurse at the Clinic every Tuesday and Thursday.', pt: 'Trabalha como enfermeira na Clínica do Harvey todas as Terças e Quintas.' }),
    entry('town_fountain', { en: 'Mon & Sun Afternoons (1:30 PM–5:00 PM)', pt: 'Tardes Seg e Dom (13:30–17:00)' }, { en: 'Sits on the bench south of the Community Center / Town Square.', pt: 'Senta-se no banco da Praça abaixo do Centro Comunitário.' }),
    entry('community_center', { en: 'Community Center (Restored)', pt: 'Centro Comunitário (Restaurado)' }, { en: 'Uses the Crafts/Boiler room area when the Community Center is restored.', pt: 'Frequenta o Centro Comunitário após ser restaurado.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 16)', pt: 'Mercado Noturno (Inv 16)' }, { en: 'Visits the Night Market on Winter 16.', pt: 'Visita o Mercado Noturno em Inverno 16.' }),
    resortEntry({ en: 'never Tue/Thu', pt: 'nunca Ter/Qui' }),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  penny: [
    entry('penny_trailer', { en: 'Home · Mornings / Rain / Winter 15', pt: 'Casa · Manhãs / Chuva / Inv 15' }, { en: 'Reads or cleans in the Trailer in mornings and stays inside on rainy days (or visits the Museum).', pt: 'Lê ou arruma o Trailer pelas manhãs e em dias de chuva (ou vai ao Museu).' }, { isHome: true }),
    entry('museum_library', { en: 'Tue / Wed / Fri Tutoring (9:00 AM–2:20 PM)', pt: 'Aulas Ter / Qua / Sex (09:00–14:20)' }, { en: 'Tutors Jas and Vincent at the Museum Library every Tue, Wed, and Fri (plus rainy days).', pt: 'Dá aulas a Jas e Vincent na Biblioteca do Museu toda Terça, Quarta e Sexta (e na chuva).' }),
    entry('town_fountain', { en: 'Sat Playground & Sun/Mon/Thu', pt: 'Sáb Parquinho e Dom/Seg/Qui' }, { en: 'Takes Jas & Vincent to the Playground north of Pierre’s on Saturdays (10:00 AM–3:00 PM); reads near Town benches on Sun/Mon/Thu.', pt: 'Leva Jas e Vincent ao parquinho aos Sábados (10:00–15:00) e lê na Praça Dom/Seg/Qui.' }),
    entry('willow_lane_1', { en: 'Tue / Wed / Fri (2:20 PM–5:50 PM)', pt: 'Ter / Qua / Sex (14:20–17:50)' }, { en: 'Escorts Vincent home to 1 Willow Lane after tutoring.', pt: 'Acompanha Vincent até casa na Alameda do Salgueiro, 1 após a aula.' }),
    entry('harveys_clinic', { en: 'Winter 4 (Checkup)', pt: 'Inverno 4 (Consulta)' }, { en: 'Annual clinic checkup on Winter 4.', pt: 'Consulta anual na Clínica em Inverno 4.' }),
    resortEntry({ en: 'never Tue/Wed/Fri', pt: 'nunca Ter/Qua/Sex' }),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  sam: [
    entry('willow_lane_1', { en: 'Home · Mornings & Rain', pt: 'Casa · Manhãs e Chuva' }, { en: 'Plays guitar or practices kickflips outside 1 Willow Lane in the mornings; stays inside on rainy days.', pt: 'Toca guitarra ou anda de skate em frente de casa pela manhã; fica dentro na chuva.' }, { isHome: true }),
    entry('jojamart', { en: 'Mon & Wed Work (Before CC)', pt: 'Trabalho Seg e Qua (Antes do CC)' }, { en: 'Works part-time sweeping/stocking at JojaMart (12:30 PM–5:30 PM) until the Community Center is completed.', pt: 'Trabalha no Mercado Joja às Segundas e Quartas (12:30–17:30) antes de concluir o Centro Comunitário.' }),
    entry('museum_library', { en: 'Mon & Wed Work (CC Restored)', pt: 'Trabalho Seg e Qua (CC Restaurado)' }, { en: 'Sweeps floors at the Museum on Mondays and Wednesdays after the Community Center is restored.', pt: 'Trabalha limpando o Museu às Segundas e Quartas após o Centro Comunitário ser restaurado.' }),
    entry('stardrop_saloon', { en: 'Fri / Sat & Rain (3:00 PM–9:00 PM)', pt: 'Sex / Sáb e Chuva (15:00–21:00)' }, { en: 'Plays pool at the Stardrop Saloon with Sebastian & Abigail on Fridays, Saturdays, and rainy afternoons.', pt: 'Joga sinuca no Saloon com Sebastian e Abigail às Sextas, Sábados e tardes de chuva.' }),
    entry('ocean_beach', { en: 'Summer Afternoons & Winter 17', pt: 'Verão Tardes e Inv 17' }, { en: 'Hangs out on The Beach in Summer and attends the Night Market on Winter 17.', pt: 'Vai à Praia nas tardes de Verão e ao Mercado Noturno em Inverno 17.' }),
    entry('harveys_clinic', { en: 'Fall 11 (Checkup)', pt: 'Outono 11 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Fall 11.', pt: 'Consulta na Clínica em Outono 11.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  sebastian: [
    entry('carpenter_shop', { en: 'Home · Basement Daily', pt: 'Casa · Porão Diário' }, { en: 'Works on his computer in the Carpenter’s Shop basement most mornings/afternoons until 6:30 PM (exits kitchen ~3:00 PM).', pt: 'Fica no computador no porão da Carpintaria até 18:30 (passa na cozinha ~15:00).' }, { isHome: true }),
    entry('mountain_lake', { en: 'Evenings 6:30 PM–9:30 PM', pt: 'Noites 18:30–21:30' }, { en: 'Stands smoking by the Mountain Lake shore every clear evening after 6:30 PM.', pt: 'Fica na margem do Lago da Montanha quase toda noite sem chuva após as 18:30.' }),
    entry('stardrop_saloon', { en: 'Fridays 3:00 PM–9:10 PM', pt: 'Sextas 15:00–21:10' }, { en: 'Plays pool with Sam and Abigail at the Stardrop Saloon every Friday.', pt: 'Joga sinuca com Sam e Abigail no Saloon toda Sexta-feira (15:00–21:10).' }),
    entry('willow_lane_1', { en: 'Saturdays 12:00 PM–5:30 PM', pt: 'Sábados 12:00–17:30' }, { en: 'Visits Sam at 1 Willow Lane on Saturday afternoons.', pt: 'Visita o Sam na Alameda do Salgueiro, 1 nas tardes de Sábado.' }),
    entry('spa_railroad', { en: 'Mon / Summer / Rain Days', pt: 'Seg / Verão / Dias de Chuva' }, { en: 'Hangs out near the Railroad / cliff on select days or stands at the Beach pier in Rain.', pt: 'Passeia perto da Ferrovia ou vai ao píer da Praia em dias de chuva.' }),
    entry('ocean_beach', { en: 'Rainy Afternoons & Winter 15', pt: 'Chuva (Píer) e Inv 15' }, { en: 'Sometimes stands at the end of the Beach pier when raining, and visits Night Market on Winter 15.', pt: 'Às vezes fica na ponta do píer da Praia na chuva; visita o Mercado Noturno em Inverno 15.' }),
    entry('harveys_clinic', { en: 'Summer 4 (Checkup)', pt: 'Verão 4 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Summer 4.', pt: 'Consulta médica na Clínica em Verão 4.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  shane: [
    entry('marnies_ranch', { en: 'Home · Weekends & After CC', pt: 'Casa · Fins de semana / Após CC' }, { en: 'At Marnie’s Ranch mornings and weekends; stays around the Ranch/Coop most of the day once the Community Center is completed.', pt: 'No Rancho da Marnie de manhã e fins de semana; passa o dia no rancho após concluir o Centro Comunitário.' }, { isHome: true }),
    entry('jojamart', { en: 'Mon–Fri Work (Before CC)', pt: 'Trabalho Seg–Sex (Antes do CC)' }, { en: 'Stocks shelves at JojaMart (9:00 AM–5:00 PM) Mon–Fri (and rainy weekends) while JojaMart is open.', pt: 'Trabalha no Mercado Joja (09:00–17:00) de Seg–Sex e fins de semana de chuva enquanto o Joja está aberto.' }),
    entry('stardrop_saloon', { en: 'Daily Evenings (5:00 PM–11:00 PM)', pt: 'Noites Diárias (17:00–23:00)' }, { en: 'Relaxes at the Stardrop Saloon every evening from 5:00 PM to 11:00 PM.', pt: 'Frequenta o Saloon Fruta Estrelar todas as noites das 17:00 às 23:00.' }),
    entry('community_center', { en: 'Weekdays (CC Restored)', pt: 'Dias úteis (CC Restaurado)' }, { en: 'Occasionally visits the Community Center after it is restored.', pt: 'Ocasionalmente visita o Centro Comunitário após ser restaurado.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 15)', pt: 'Mercado Noturno (Inv 15)' }, { en: 'Attends the Night Market on Winter 15.', pt: 'Visita o Mercado Noturno em Inverno 15.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  caroline: [
    entry('pierres_store', { en: 'Home · Sunroom & Tue Aerobics', pt: 'Casa · Jardim e Aeróbica Ter' }, { en: 'Inside Pierre’s Store or her Sunroom mornings; hosts Tuesday aerobics class (10:00 AM–4:00 PM) with Robin, Marnie, Emily, and Jodi.', pt: 'Em casa ou no jardim interno pela manhã; recebe a aula de aeróbica às Terças (10:00–16:00).' }, { isHome: true }),
    entry('town_fountain', { en: 'Wed / Fri / Sun Afternoons', pt: 'Tardes Qua / Sex / Dom' }, { en: 'Chats with Jodi near the Town Square / Fountain.', pt: 'Conversa com Jodi perto da Fonte e Praça da Vila.' }),
    entry('museum_library', { en: 'Wednesdays Afternoon', pt: 'Quartas à tarde' }, { en: 'Visits the Library / Museum on Wednesday afternoons.', pt: 'Visita a Biblioteca / Museu nas tardes de Quarta.' }),
    entry('community_center', { en: 'Saturdays (CC Restored)', pt: 'Sábados (CC Restaurado)' }, { en: 'Visits the Community Center on Saturdays once restored.', pt: 'Visita o Centro Comunitário aos Sábados após restaurado.' }),
    entry('harveys_clinic', { en: 'Fall 25 (Checkup)', pt: 'Outono 25 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Fall 25.', pt: 'Consulta na Clínica em Outono 25.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  clint: [
    entry('blacksmith', { en: 'Shop · 9:00 AM–4:00 PM (Not Fri w/ CC)', pt: 'Ferreiro · 09:00–16:00 (Fecha Sex c/ CC)' }, { en: 'Runs the Blacksmith counter Sat–Thu (9:00 AM–4:00 PM). Also open Fridays until the Community Center is completed.', pt: 'Atende no Ferreiro de Sáb–Qui (09:00–16:00). Também abre às Sextas antes de concluir o CC.' }, { isHome: true }),
    entry('community_center', { en: 'Fridays (CC Restored, No Rain)', pt: 'Sextas (CC Restaurado, sem chuva)' }, { en: 'Spends Fridays inspecting the Boiler Room once the Community Center is restored (unless raining).', pt: 'Passa as Sextas na Sala da Caldeira do Centro Comunitário após restaurá-lo (salvo chuva).' }),
    entry('stardrop_saloon', { en: 'Daily Evenings (7:00 PM–12:00 AM)', pt: 'Noites Diárias (19:00–00:00)' }, { en: 'Sits at the Stardrop Saloon every evening from 7:00 PM until midnight.', pt: 'Vai ao Saloon Fruta Estrelar todas as noites das 19:00 até meia-noite.' }),
    entry('harveys_clinic', { en: 'Winter 16 (Checkup)', pt: 'Inverno 16 (Consulta)' }, { en: 'Checkup at Harvey’s Clinic on Winter 16.', pt: 'Consulta na Clínica em Inverno 16.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 15)', pt: 'Mercado Noturno (Inv 15)' }, { en: 'Attends the Night Market on Winter 15.', pt: 'Visita o Mercado Noturno em Inverno 15.' }),
    resortEntry({ en: 'Fridays only', pt: 'apenas Sextas' }),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  demetrius: [
    entry('carpenter_shop', { en: 'Home · Lab & Rainy Days', pt: 'Casa · Laboratório e Chuva' }, { en: 'Studies in his Mountain home laboratory mornings and stays inside during Rain.', pt: 'Pesquisa em seu laboratório na Carpintaria pela manhã e em dias de chuva.' }, { isHome: true }),
    entry('mountain_lake', { en: 'Clear Afternoons (Lake / Cliff)', pt: 'Tardes sem Chuva (Lago)' }, { en: 'Collects samples near Mountain Lake & Fountain in sunny afternoons.', pt: 'Coleta amostras perto do Lago da Montanha e da Fonte em tardes sem chuva.' }),
    entry('stardrop_saloon', { en: 'Fridays (6:30 PM–11:30 PM)', pt: 'Sextas (18:30–23:30)' }, { en: 'Dances with Robin at the Stardrop Saloon every Friday night.', pt: 'Dança com Robin no Saloon toda Sexta-feira à noite.' }),
    entry('harveys_clinic', { en: 'Summer 25 (Checkup)', pt: 'Verão 25 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Summer 25.', pt: 'Consulta na Clínica em Verão 25.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  dwarf: [
    entry('the_mines', { en: 'Every Day · Always Inside Mines', pt: 'Todos os dias · Sempre nas Minas' }, { en: 'Stays permanently in the eastern alcove of The Mines entrance behind the breakable rock (requires Steel Pickaxe or Bomb). Never visits Calico Desert.', pt: 'Fica sempre na sala à direita da entrada das Minas atrás da pedra quebrável (Picareta de Aço ou Bomba). Nunca vai ao Deserto.' }, { isHome: true }),
  ],
  evelyn: [
    entry('river_road_1', { en: 'Home · Mornings / Rain / Evenings', pt: 'Casa · Manhãs / Chuva / Noites' }, { en: 'Bakes in her kitchen at 1 River Road mornings, rainy days, and evenings.', pt: 'Assa doces em casa na Rua do Rio, 1 pela manhã, na chuva e à noite.' }, { isHome: true }),
    entry('town_fountain', { en: 'Clear Days · Town Gardens', pt: 'Dias sem Chuva · Jardins' }, { en: 'Tends the Town Square flower beds and sits outside around midday.', pt: 'Cuida dos canteiros da Praça da Vila por volta do meio-dia.' }),
    entry('community_center', { en: 'Mon / Thu / Sat (CC Restored)', pt: 'Seg / Qui / Sáb (CC Restaurado)' }, { en: 'Visits the Community Center on Mondays, Thursdays, and Saturdays after restoration.', pt: 'Visita o Centro Comunitário às Segundas, Quintas e Sábados após restaurado.' }),
    entry('harveys_clinic', { en: '2nd & 23rd of Every Season', pt: 'Dias 2 e 23 de Cada Estação' }, { en: 'Has her own checkup on the 2nd of every season and accompanies George on the 23rd.', pt: 'Consulta própria no dia 2 de cada estação e acompanha George no dia 23.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 17)', pt: 'Mercado Noturno (Inv 17)' }, { en: 'Attends the Night Market on Winter 17. Never visits Ginger Island Resort.', pt: 'Visita o Mercado Noturno em Inverno 17. Nunca vai ao Resort da Ilha.' }),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  george: [
    entry('river_road_1', { en: 'Home · Almost All Day', pt: 'Casa · Quase Todo o Dia' }, { en: 'Watches TV in the living room at 1 River Road most days; rolls outside near the tree on sunny Summer Fridays & Sundays.', pt: 'Assiste TV em casa quase todo o dia; sai para a praça em Sextas de Verão e Domingos sem chuva.' }, { isHome: true }),
    entry('town_fountain', { en: 'Sundays & Summer Fridays', pt: 'Domingos e Sextas de Verão' }, { en: 'Sits outdoors near Town Square on sunny Summer Fridays and Sunday afternoons.', pt: 'Fica ao ar livre perto da Praça em Sextas de Verão e tardes de Domingo.' }),
    entry('harveys_clinic', { en: '23rd of Every Season (Checkup)', pt: 'Dia 23 de Cada Estação' }, { en: 'Monthly checkup at Harvey’s Clinic on the 23rd of every season with Evelyn.', pt: 'Consulta na Clínica no dia 23 de cada estação acompanhado pela Evelyn.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 17)', pt: 'Mercado Noturno (Inv 17)' }, { en: 'Visits the Night Market on Winter 17. Never visits Ginger Island Resort.', pt: 'Visita o Mercado Noturno em Inverno 17. Nunca vai ao Resort da Ilha.' }),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  gus: [
    entry('stardrop_saloon', { en: 'Work · Daily 12:00 PM–12:30 AM', pt: 'Trabalho · 12:00–00:30 Diário' }, { en: 'Tends the Stardrop Saloon bar daily from noon until 12:30 AM (open all rainy days).', pt: 'Fica no balcão do Saloon diariamente do meio-dia até 00:30 (e em dias de chuva).' }, { isHome: true }),
    entry('pierres_store', { en: 'Mondays Morning (8:30 AM–11:30 AM)', pt: 'Segundas de Manhã (08:30–11:30)' }, { en: 'Buys fresh produce at Pierre’s General Store on Monday mornings.', pt: 'Compra ingredientes no Armazém do Pierre nas manhãs de Segunda-feira.' }),
    entry('community_center', { en: 'Tuesdays (CC Restored)', pt: 'Terças (CC Restaurado)' }, { en: 'Visits the Community Center kitchen/pantry on Tuesdays once restored.', pt: 'Visita o Centro Comunitário às Terças após ser restaurado.' }),
    entry('harveys_clinic', { en: 'Fall 4 (Checkup)', pt: 'Outono 4 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Fall 4.', pt: 'Consulta na Clínica em Outono 4.' }),
    resortEntry({ en: 'leaves cash box at bar', pt: 'deixa caixa no balcão' }),
    desertFestivalEntry('Primavera 15', 'Spring 15', { en: 'plus may cook at the Chef stall', pt: 'e pode cozinhar na barraca do Chef' }),
  ],
  jas: [
    entry('marnies_ranch', { en: 'Home · Mornings / Rain / Evenings', pt: 'Casa · Manhãs / Chuva / Noites' }, { en: 'At Marnie’s Ranch in mornings, evenings, and all day when raining.', pt: 'No Rancho da Marnie de manhã, à noite e em dias de chuva.' }, { isHome: true }),
    entry('museum_library', { en: 'Tue / Wed / Fri (9:00 AM–2:20 PM)', pt: 'Ter / Qua / Sex (09:00–14:20)' }, { en: 'Tutored by Penny at the Museum Library on Tuesdays, Wednesdays, and Fridays.', pt: 'Tem aulas com a Penny no Museu todas as Terças, Quartas e Sextas.' }),
    entry('town_fountain', { en: 'Saturdays (10:00 AM–3:00 PM)', pt: 'Sábados (10:00–15:00)' }, { en: 'Plays at the Town Playground north of Pierre’s on Saturdays.', pt: 'Brinca no Parquinho ao norte do Pierre aos Sábados.' }),
    entry('forest_pond', { en: 'Clear Afternoons / Sun', pt: 'Tardes / Domingos' }, { en: 'Jumps rope under the big tree south of Marnie’s Ranch on clear days & Sundays.', pt: 'Pula corda perto da árvore ao sul do Rancho em dias sem chuva e Domingos.' }),
    entry('harveys_clinic', { en: 'Winter 18 (Checkup)', pt: 'Inverno 18 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Winter 18 (and accompanied on 9th/23rd).', pt: 'Consulta na Clínica em Inverno 18.' }),
    resortEntry({ en: 'with an adult', pt: 'com um adulto' }),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  jodi: [
    entry('willow_lane_1', { en: 'Home · Mornings & Rain', pt: 'Casa · Manhãs e Chuva' }, { en: 'At 1 Willow Lane mornings and on rainy days.', pt: 'Na Alameda do Salgueiro, 1 de manhã e em dias de chuva.' }, { isHome: true }),
    entry('pierres_store', { en: 'Tue Aerobics & Sun/Thu Morning', pt: 'Aeróbica Ter e Compras' }, { en: 'Attends Caroline’s Tuesday aerobics class at Pierre’s (1:00 PM–4:00 PM) and shops there once CC is complete.', pt: 'Vai à aula de aeróbica às Terças no Pierre (13:00–16:00) e faz compras lá após o CC.' }),
    entry('jojamart', { en: 'Mon / Wed / Sat (Before CC)', pt: 'Seg / Qua / Sáb (Antes do CC)' }, { en: 'Shops at JojaMart when it is still open.', pt: 'Faz compras no Mercado Joja enquanto ele estiver aberto.' }),
    entry('community_center', { en: 'Wed / Fri / Sat (CC Restored)', pt: 'Qua / Sex / Sáb (CC Restaurado)' }, { en: 'Visits the Community Center on Wed/Fri/Sat after restoration.', pt: 'Visita o Centro Comunitário Qua/Sex/Sáb após ser restaurado.' }),
    entry('harveys_clinic', { en: 'Spring 11 & Spring 18', pt: 'Primavera 11 e Primavera 18' }, { en: 'Brings Vincent on Spring 11 and has her own checkup on Spring 18.', pt: 'Acompanha Vincent em Prim 11 e tem consulta própria em Prim 18.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  kent: [
    entry('willow_lane_1', { en: 'Home · Year 2+ Mornings & Rain', pt: 'Casa · Ano 2+ Manhãs e Chuva' }, { en: 'Arrives Spring 1, Year 2. Home in mornings until ~1:00 PM and rainy mornings.', pt: 'Chega em Prim 1, Ano 2. Fica em casa até ~13:00 e manhãs de chuva.' }, { isHome: true }),
    entry('town_river', { en: 'Mon–Thu Afternoons (River/Trees)', pt: 'Tardes Seg–Qui (Rio/Árvores)' }, { en: 'Stands quietly by the trees near the river/town south edge on Mon–Thu afternoons.', pt: 'Fica observando perto das árvores ao sul da vila nas tardes de Seg–Qui.' }),
    entry('stardrop_saloon', { en: 'Fri / Sat Evenings & Rain 2:00 PM', pt: 'Sex / Sáb Noite e Chuva 14:00' }, { en: 'Visits the Stardrop Saloon on Friday & Saturday evenings and rainy afternoons (2:00 PM+).', pt: 'Vai ao Saloon nas noites de Sexta, Sábado e tardes de chuva (14:00+).' }),
    resortEntry(),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  krobus: [
    entry('the_sewers', { en: 'Every Day · Always Inside Sewers', pt: 'Todos os dias · Sempre nos Esgotos' }, { en: 'Lives permanently in The Sewers (Rusty Key after 60 Museum donations). Only leaves if invited to the Movie Theater or as your roommate. Never visits Calico Desert.', pt: 'Vive nos Esgotos (Chave Enferrujada após 60 doações no Museu). Só sai se convidado ao Cinema ou morando na Fazenda. Nunca vai ao Deserto.' }, { isHome: true }),
  ],
  leo: [
    entry('ginger_jungle', { en: 'Ginger Island (< 6 Hearts)', pt: 'Ilha Gengibre (< 6 Corações)' }, { en: 'Lives in the Jungle Treehouse on east Ginger Island until reaching 6 hearts; walks Island South docks on Tuesdays.', pt: 'Vive na Casa na Árvore a leste da Ilha Gengibre antes de 6 corações; visita o píer sul às Terças.' }, { isHome: true }),
    entry('linus_tent', { en: 'Mountain Treehouse (6+ Hearts)', pt: 'Montanha (6+ Corações)' }, { en: 'Moves permanently to the treehouse above Linus’s tent after his 6-heart event!', pt: 'Muda-se definitivamente para a casa na árvore ao lado do Linus após o evento de 6 corações!' }),
    entry('museum_library', { en: '6+ Hearts · Tue / Wed / Fri', pt: '6+ Corações · Ter / Qua / Sex' }, { en: 'Joins Penny’s Museum classes with Jas and Vincent after moving to the Valley.', pt: 'Participa das aulas no Museu com Jas e Vincent após se mudar para o Vale.' }),
    entry('mountain_lake', { en: '6+ Hearts · Afternoons w/ Linus', pt: '6+ Corações · Tardes c/ Linus' }, { en: 'Hangs out by Mountain Lake with Linus in clear afternoons.', pt: 'Passa as tardes sem chuva com Linus perto do Lago da Montanha.' }),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  lewis: [
    entry('mayors_manor', { en: 'Home · Mornings & Rain', pt: 'Casa · Manhãs e Chuva' }, { en: 'At Mayor’s Manor early mornings and during rain before heading to town or Saloon.', pt: 'Na Mansão do Prefeito de manhã cedo e em dias de chuva.' }, { isHome: true }),
    entry('pierres_store', { en: 'Mon / Days 1 & 6 (Taxes)', pt: 'Seg / Dias 1 e 6 (Taxas)' }, { en: 'Inspects Pierre’s Store and collects town taxes on Mondays and days 1 & 6.', pt: 'Visita o Armazém do Pierre às Segundas e dias 1 e 6.' }),
    entry('blacksmith', { en: 'Days 3, 20 & 24 (11:00 AM–3:00 PM)', pt: 'Dias 3, 20 e 24 (11:00–15:00)' }, { en: 'Visits Clint at the Blacksmith (and Museum) on the 3rd, 20th, and 24th.', pt: 'Visita o Ferreiro Clint nos dias 3, 20 e 24 de cada estação.' }),
    entry('marnies_ranch', { en: 'Tuesdays & Days 15 / 20', pt: 'Terças e Dias 15 / 20' }, { en: 'Checks in at Marnie’s Ranch on Tuesdays and days 15 & 20.', pt: 'Visita o Rancho da Marnie às Terças e dias 15 e 20.' }),
    entry('community_center', { en: 'Sundays (CC Restored)', pt: 'Domingos (CC Restaurado)' }, { en: 'Admires the restored Community Center on Sundays.', pt: 'Visita o Centro Comunitário restaurado aos Domingos.' }),
    entry('stardrop_saloon', { en: 'Fridays & Rainy Evenings', pt: 'Sextas e Noites de Chuva' }, { en: 'Dines at the Stardrop Saloon on Friday nights and rainy evenings.', pt: 'Janta no Saloon nas noites de Sexta e dias de chuva.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15–17', 'Spring 15–17'),
  ],
  linus: [
    entry('linus_tent', { en: 'Home · Mornings / Rain / Campfire', pt: 'Casa · Manhãs / Chuva / Fogueira' }, { en: 'By his tent campfire early mornings and nights; shelters inside during Rain (steps behind bush briefly).', pt: 'Na fogueira da barraca de manhã e à noite; fica dentro da barraca quando chove.' }, { isHome: true }),
    entry('mountain_lake', { en: 'Spring/Summer/Fall Clear Days', pt: 'Prim/Ver/Out Dias sem Chuva' }, { en: 'Stands near the northern shore of Mountain Lake or by the bushes/trees in afternoons.', pt: 'Fica na margem norte do Lago da Montanha nas tardes sem chuva.' }),
    entry('spa_railroad', { en: 'Winter Days (8:00 AM–2:00 PM)', pt: 'Inverno (08:00–14:00)' }, { en: 'Warms up inside the Bathhouse/Spa entrance during cold Winter days.', pt: 'Se aquece dentro da entrada do Spa nos dias frios de Inverno.' }),
    entry('ocean_beach', { en: 'Night Market (Winter 15)', pt: 'Mercado Noturno (Inv 15)' }, { en: 'Visits the Night Market beach on Winter 15. Never visits Ginger Island Resort.', pt: 'Visita o Mercado Noturno em Inverno 15. Nunca vai ao Resort da Ilha.' }),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  marnie: [
    entry('marnies_ranch', { en: 'Shop · Wed–Sun 9:00 AM–4:00 PM', pt: 'Rancho · Qua–Dom 09:00–16:00' }, { en: 'Runs the Ranch counter Wed–Sun (9:00 AM–4:00 PM) and stays home Mondays/Rain after morning errands.', pt: 'Atende no Rancho de Qua–Dom (09:00–16:00) e fica em casa na chuva.' }, { isHome: true }),
    entry('pierres_store', { en: 'Tuesdays (10:30 AM–4:00 PM)', pt: 'Terças (10:30–16:00)' }, { en: 'Attends Tuesday aerobics class at Pierre’s (Ranch counter closed on Tuesdays!).', pt: 'Vai à aula de aeróbica no Pierre às Terças-feiras (Rancho fechado).' }),
    entry('stardrop_saloon', { en: 'Daily Evenings (5:00 PM–11:00 PM)', pt: 'Noites Diárias (17:00–23:00)' }, { en: 'Socializes with Lewis and villagers at the Stardrop Saloon most evenings.', pt: 'Fica no Saloon Fruta Estrelar quase todas as noites (17:00–23:00).' }),
    entry('harveys_clinic', { en: 'Fall 18 & Winter 18', pt: 'Outono 18 e Inverno 18' }, { en: 'Clinic checkup on Fall 18 and accompanies Jas on Winter 18.', pt: 'Consulta na Clínica em Outono 18 e acompanha Jas em Inverno 18.' }),
    resortEntry({ en: 'Mon / Tue only', pt: 'apenas Seg / Ter' }),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  pam: [
    entry('penny_trailer', { en: 'Home · Mornings (Until 8:30 / 12:00)', pt: 'Trailer · Manhãs' }, { en: 'Home in the Trailer until 8:30 AM (if Bus active) or until noon (if Bus not yet repaired).', pt: 'No Trailer até 08:30 (se Ônibus ativo) ou até 12:00 (se Ônibus quebrado).' }, { isHome: true }),
    entry('bus_stop', { en: 'Bus Driver · Daily 10:10 AM–5:00 PM (Vault Done)', pt: 'Motorista · 10:10–17:00 (Cofre Concluído)' }, { en: 'Stands beside the Bus daily (10:10 AM–5:00 PM) once all Vault bundles are completed so you can ride to Calico Desert!', pt: 'Fica no Ponto de Ônibus diariamente (10:10–17:00) após concluir todos os conjuntos do Cofre!' }),
    entry('jojamart', { en: '12:00 PM–4:00 PM (If Bus Broken)', pt: '12:00–16:00 (Se Ônibus Quebrado)' }, { en: 'Shops at JojaMart afternoons while the Bus is still broken.', pt: 'Vai ao Mercado Joja à tarde enquanto o ônibus ainda estiver quebrado.' }),
    entry('stardrop_saloon', { en: 'Daily Evenings (5:00 PM–12:00 AM)', pt: 'Noites Diárias (17:00–00:00)' }, { en: 'Heads straight to the Stardrop Saloon every night at 5:00 PM.', pt: 'Vai direto para o Saloon todas as noites às 17:00.' }),
    entry('harveys_clinic', { en: 'Spring 25 (Checkup)', pt: 'Primavera 25 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Spring 25.', pt: 'Consulta médica na Clínica em Primavera 25.' }),
    resortEntry(),
    desertFestivalEntry('Primavera 15–17', 'Spring 15–17', { en: 'drives the festival bus & attends Spring 16', pt: 'dirige o ônibus e passeia em Prim 16' }),
  ],
  pierre: [
    entry('pierres_store', { en: 'Shop · 9:00 AM–5:00 PM (Closed Wed w/o CC)', pt: 'Armazém · 09:00–17:00 (Fecha Qua antes do CC)' }, { en: 'Behind the counter 9:00 AM–5:00 PM daily (closed Wednesdays until Community Center is restored).', pt: 'No balcão das 09:00 às 17:00 diariamente (fecha às Quartas antes de restaurar o CC).' }, { isHome: true }),
    entry('stardrop_saloon', { en: 'Fridays Evenings (5:00 PM–11:00 PM)', pt: 'Sextas à Noite (17:00–23:00)' }, { en: 'Visits the Stardrop Saloon on Friday nights after closing the store.', pt: 'Vai ao Saloon nas noites de Sexta-feira após fechar a loja.' }),
    entry('community_center', { en: 'After CC Restored', pt: 'Após Restaurar CC' }, { en: 'Store stays open 7 days/week once the Community Center is completed.', pt: 'Passa a abrir todos os dias da semana após concluir o Centro Comunitário.' }),
    resortEntry({ en: 'leaves cash box on counter', pt: 'deixa caixa no balcão' }),
    desertFestivalEntry('Primavera 15', 'Spring 15'),
  ],
  robin: [
    entry('carpenter_shop', { en: 'Shop · Wed–Mon 9:00 AM–5:00 PM', pt: 'Carpintaria · Qua–Seg 09:00–17:00' }, { en: 'Runs the Carpenter’s Shop counter Wed–Mon (or works on your Farm when building/upgrading). Stays home on rainy days.', pt: 'Atende na Carpintaria de Qua–Seg (ou trabalha na sua Fazenda durante obras). Fica em casa na chuva.' }, { isHome: true }),
    entry('pierres_store', { en: 'Tuesdays (10:00 AM–4:00 PM)', pt: 'Terças (10:00–16:00)' }, { en: 'Shop closed Tuesday for Caroline’s aerobics class at Pierre’s.', pt: 'Fecha às Terças para a aula de aeróbica na casa da Caroline/Pierre.' }),
    entry('stardrop_saloon', { en: 'Fridays (7:00 PM–9:00 PM)', pt: 'Sextas (19:00–21:00)' }, { en: 'Dances with Demetrius at the Stardrop Saloon on Friday evenings.', pt: 'Dança com Demetrius no Saloon nas noites de Sexta-feira.' }),
    entry('community_center', { en: 'Mondays (CC Restored)', pt: 'Segundas (CC Restaurado)' }, { en: 'Visits the restored Community Center on Mondays.', pt: 'Visita o Centro Comunitário restaurado às Segundas.' }),
    entry('harveys_clinic', { en: 'Summer 18 (Checkup)', pt: 'Verão 18 (Consulta)' }, { en: 'Checkup at Harvey’s Clinic on Summer 18.', pt: 'Consulta na Clínica em Verão 18.' }),
    resortEntry({ en: 'Tuesdays only', pt: 'apenas Terças' }),
    desertFestivalEntry('Primavera 16', 'Spring 16'),
  ],
  sandy: [
    entry('calico_oasis', { en: 'Oasis Shop · Daily 9:00 AM–11:50 PM (Bus Needed)', pt: 'Loja Oásis · 09:00–23:50 (Requer Ônibus)' }, { en: 'Always inside the Oasis shop in southwest Calico Desert (9:00 AM–11:50 PM). Requires repairing the Bus via the Vault Room.', pt: 'Sempre dentro da loja Oásis no Deserto Calico (09:00–23:50). Exige consertar o Ônibus na sala do Cofre.' }, { isHome: true }),
    entry('calico_desert', { en: 'Fall 15 & Desert Festival (Spr 15–17)', pt: 'Outono 15 e Festival (Prim 15–17)' }, { en: 'Walks outside the Oasis with Emily on Fall 15 (her birthday) after 1:00 PM, and visits Emily’s outfit booth on Spring 15–17!', pt: 'Caminha pelo deserto com Emily em Outono 15 (aniversário dela) após 13:00, e fica na barraca da Emily em Primavera 15–17!' }, { isDesert: true }),
  ],
  vincent: [
    entry('willow_lane_1', { en: 'Home · Mornings / Rain / Evenings', pt: 'Casa · Manhãs / Chuva / Noites' }, { en: 'At 1 Willow Lane mornings, evenings, and all day when raining (except Spring 11 clinic visit).', pt: 'Na Alameda do Salgueiro, 1 de manhã, à noite e em dias de chuva (salvo Prim 11).' }, { isHome: true }),
    entry('museum_library', { en: 'Tue / Wed / Fri (9:00 AM–2:20 PM)', pt: 'Ter / Qua / Sex (09:00–14:20)' }, { en: 'Tutored by Penny at the Museum Library on Tue, Wed, and Fri.', pt: 'Tem aulas com a Penny na Biblioteca do Museu às Terças, Quartas e Sextas.' }),
    entry('town_fountain', { en: 'Saturdays (10:00 AM–3:00 PM)', pt: 'Sábados (10:00–15:00)' }, { en: 'Plays at the Town Playground north of Pierre’s on Saturdays.', pt: 'Brinca no Parquinho ao norte do Pierre aos Sábados.' }),
    entry('ocean_beach', { en: 'Summer Afternoons & Winter 16', pt: 'Verão Tardes e Inv 16' }, { en: 'Visits The Beach with Jodi in Summer and attends Night Market on Winter 16.', pt: 'Vai à Praia no Verão e ao Mercado Noturno em Inverno 16.' }),
    entry('harveys_clinic', { en: 'Spring 11 (Checkup)', pt: 'Primavera 11 (Consulta)' }, { en: 'Clinic checkup with Jodi on Spring 11.', pt: 'Consulta na Clínica com Jodi em Primavera 11.' }),
    resortEntry({ en: 'with an adult', pt: 'com um adulto' }),
    desertFestivalEntry('Primavera 17', 'Spring 17'),
  ],
  willy: [
    entry('fish_shop', { en: 'Shop · Sun–Fri 9:00 AM–5:00 PM', pt: 'Peixaria · Dom–Sex 09:00–17:00' }, { en: 'Runs the Fish Shop (9:00 AM–5:00 PM) Sun–Fri; closed Saturdays to fish unless raining. Also ferries players to Ginger Island.', pt: 'Atende na Peixaria (09:00–17:00) Dom–Sex; fecha aos Sábados para pescar, salvo se chover. Opera o barco da Ilha Gengibre.' }, { isHome: true }),
    entry('ocean_beach', { en: 'Mornings (6:10 AM–8:50 AM) & Sat', pt: 'Manhãs (06:10–08:50) e Sáb' }, { en: 'Fishes on the main Beach dock before opening at 9 AM, all day Saturdays, and attends Night Market (Winter 15–17).', pt: 'Pesca no píer antes de abrir às 09:00, nos Sábados e no Mercado Noturno (Inv 15–17).' }),
    entry('stardrop_saloon', { en: 'Winter & Rain Evenings (5:00 PM+)', pt: 'Inverno e Chuva (17:00+)' }, { en: 'Relaxes at the Stardrop Saloon evenings during Winter and rainy days.', pt: 'Vai ao Saloon Fruta Estrelar às noites durante o Inverno e dias de chuva.' }),
    entry('harveys_clinic', { en: 'Spring 9 (Checkup)', pt: 'Primavera 9 (Consulta)' }, { en: 'Annual checkup at Harvey’s Clinic on Spring 9. Never visits the Ginger Island Resort itself.', pt: 'Consulta na Clínica em Primavera 9. Nunca visita o Resort como turista.' }),
    desertFestivalEntry('Primavera 15–17', 'Spring 15–17'),
  ],
  wizard: [
    entry('wizards_tower', { en: 'Every Day · Always Inside Tower', pt: 'Todos os dias · Sempre na Torre' }, { en: 'Stays permanently inside Wizard’s Tower (6:00 AM–11:00 PM daily, including rain). Never visits Calico Desert or Ginger Island Resort.', pt: 'Permanece sempre dentro da Torre do Feiticeiro (06:00–23:00 diariamente, inclusive na chuva). Nunca vai ao Deserto ou Resort.' }, { isHome: true }),
  ],
};

export function doesVillagerGoToDesert(villager: Villager): boolean {
  const defs = VILLAGER_SCHEDULES[villager.id] ?? [];
  return defs.some((d) => Boolean(d.isDesert));
}

export function getVillagerScheduleSpots(
  villager: Villager,
  busBundleCompleted = false,
): VillagerMapSpotEntry[] {
  const defs = VILLAGER_SCHEDULES[villager.id] ?? [
    entry(
      'pierres_store',
      { en: 'Pelican Town', pt: 'Vila Pelicanos' },
      {
        en: villager.location.en,
        pt: villager.location.pt,
      },
      { isHome: true },
    ),
  ];

  const entries: VillagerMapSpotEntry[] = [];
  for (const def of defs) {
    if (def.isDesert && !busBundleCompleted) {
      continue;
    }
    const spot = MAP_SPOTS[def.spotId];
    if (!spot) continue;
    entries.push({
      spot,
      isHome: def.isHome,
      isDesert: def.isDesert,
      condition: def.condition,
      schedule: def.schedule,
    });
  }

  return entries;
}

export function getVillagerMapSpotIds(villager: Villager, busBundleCompleted = true): string[] {
  return getVillagerScheduleSpots(villager, busBundleCompleted).map((e) => e.spot.id);
}

export function getVillagerMapLocations(
  villager: Villager,
  busBundleCompleted = true,
): MapLocationSpot[] {
  return getVillagerScheduleSpots(villager, busBundleCompleted).map((e) => e.spot);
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
