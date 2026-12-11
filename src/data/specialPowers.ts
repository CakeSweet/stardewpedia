import type { SpecialPower } from '../types/stardew';

export const SPECIAL_POWERS: SpecialPower[] = [
  // ---------------------------------------------------------------------------
  // 12 Special Items (Wallet / Knowledge)
  // ---------------------------------------------------------------------------
  {
    id: 'forest_magic',
    category: 'special_item',
    iconKey: 'forest_magic',
    name: { en: 'Forest Magic', pt: 'Magia da Floresta' },
    effect: {
      en: 'Grants the ability to read the language of the Junimos inside the Community Center.',
      pt: 'Permite ler a língua dos Junimos nos pergaminhos dourados do Centro Comunitário.',
    },
    sourceSummary: {
      en: 'Wizard’s Tower (Quest: Meet the Wizard)',
      pt: 'Torre do Mago (Missão: Conheça o Feiticeiro)',
    },
    locationHint: {
      en: 'Cindersap Forest — Wizard’s Tower',
      pt: 'Floresta Cinzaseiva — Torre do Mago',
    },
    cost: {
      en: 'Inspect Golden Scroll in Community Center',
      pt: 'Ler o Pergaminho Dourado no Centro Comunitário',
    },
    howToGet: [
      {
        en: 'Enter Pelican Town from the Bus Stop between 8:00 AM and 1:00 PM on a sunny day after Spring 5 to trigger the Community Center cutscene with Mayor Lewis.',
        pt: 'Entre na Vila Pelicanos pelo Ponto de Ônibus entre 08:00 e 13:00 em um dia de sol após 5 de Primavera para liberar o Centro Comunitário com o Prefeito Lewis.',
      },
      {
        en: 'Go inside the Community Center and examine the glowing Golden Scroll in the lower-left room.',
        pt: 'Entre no Centro Comunitário e examine o Pergaminho Dourado brilhante na sala inferior esquerda.',
      },
      {
        en: 'The next morning, read the Wizard’s letter and visit his tower in western Cindersap Forest to drink the forest potion and unlock Forest Magic.',
        pt: 'Na manhã seguinte, leia a carta do Feiticeiro (Mago) e visite a torre dele no oeste da Floresta Cinzaseiva para beber a poção e desbloquear a Magia da Floresta.',
      },
    ],
  },
  {
    id: 'dwarvish_translation_guide',
    category: 'special_item',
    iconKey: 'dwarvish_translation_guide',
    name: { en: 'Dwarvish Translation Guide', pt: 'Guia da Linguagem Anã' },
    effect: {
      en: 'Allows you to understand and shop with the Dwarf in the Mines and the Volcano Dwarf on Ginger Island.',
      pt: 'Permite entender e comprar itens do Anão nas Minas e do Anão do Vulcão na Ilha Gengibre.',
    },
    sourceSummary: {
      en: 'Museum Reward (Donate all 4 Dwarf Scrolls)',
      pt: 'Recompensa do Museu (Doar os 4 Pergaminhos Anões)',
    },
    locationHint: {
      en: 'Archaeology Office / Museum (Gunther)',
      pt: 'Museu da Vila Pelicanos (Gunther)',
    },
    cost: {
      en: 'Dwarf Scrolls I, II, III, and IV',
      pt: 'Pergaminhos Anões I, II, III e IV',
    },
    howToGet: [
      {
        en: 'Find all four Dwarf Scrolls (I, II, III, and IV) by tilling dirt patches and slaying monsters across different floors of The Mines.',
        pt: 'Encontre os quatro Pergaminhos Anões (I, II, III e IV) cavando terra com a enxada ou derrotando monstros nos andares das Minas.',
      },
      {
        en: 'Scroll I drops anywhere in The Mines; Scroll II on floors 1–40 (or Blue Slimes/Frost Bats); Scroll III from blue/purple monsters (floors 41–120); Scroll IV on floors 80+.',
        pt: 'O Pergaminho I cai em qualquer andar; o II nos andares 1–40 (ou Gosmas/Morcegos de Gelo); o III de monstros a partir do andar 41; e o IV nos andares 80+.',
      },
      {
        en: 'Donate all four scrolls to Gunther at the Museum and collect the Dwarvish Translation Guide from Rewards.',
        pt: 'Doe os quatro pergaminhos ao Gunther no Museu e resgate o Guia da Linguagem Anã nas recompensas.',
      },
    ],
  },
  {
    id: 'rusty_key',
    category: 'special_item',
    iconKey: 'rusty_key',
    name: { en: 'Rusty Key', pt: 'Chave Enferrujada' },
    effect: {
      en: 'Unlocks The Sewers beneath Pelican Town and Cindersap Forest, granting access to Krobus and the Statue of Uncertainty.',
      pt: 'Abre os Esgotos abaixo da Vila Pelicanos e da Floresta Cinzaseiva, dando acesso ao Krobus e à Estátua da Incerteza.',
    },
    sourceSummary: {
      en: 'Gunther cutscene (60 Museum donations)',
      pt: 'Evento com Gunther (60 doações no Museu)',
    },
    locationHint: {
      en: 'Farmhouse doorstep / Museum',
      pt: 'Porta da Fazenda / Museu',
    },
    cost: {
      en: 'Donate 60 items to the Museum',
      pt: 'Doar 60 itens ao Museu',
    },
    howToGet: [
      {
        en: 'Donate any 60 unique artifacts or minerals to Gunther at the Museum.',
        pt: 'Doe qualquer combinação de 60 artefatos ou minerais diferentes para o Gunther no Museu.',
      },
      {
        en: 'The following morning, Gunther visits your farmhouse doorstep and hands you the Rusty Key.',
        pt: 'Na manhã seguinte, o próprio Gunther aparece na porta da sua casa e entrega a Chave Enferrujada.',
      },
      {
        en: 'Use it on the sewer grate south of Pelican Town or at the southern edge of Cindersap Forest.',
        pt: 'Use a chave no bueiro ao sul da Vila Pelicanos ou na entrada sul da Floresta Cinzaseiva.',
      },
    ],
  },
  {
    id: 'club_card',
    category: 'special_item',
    iconKey: 'club_card',
    name: { en: 'Club Card', pt: 'Cartão do Clube' },
    effect: {
      en: 'Grants permanent access to Qi’s Casino behind Sandy’s Oasis store in the Calico Desert.',
      pt: 'Libera acesso permanente ao Cassino do Sr. Qi nos fundos da loja Oásis no Deserto Calico.',
    },
    sourceSummary: {
      en: 'Questline: The Mysterious Qi',
      pt: 'Linha de Missões: O Misterioso Qi',
    },
    locationHint: {
      en: 'Backwoods Tunnel -> Train -> Lewis’s House -> Calico Desert',
      pt: 'Túnel do Ponto de Ônibus -> Estação -> Casa do Lewis -> Deserto',
    },
    cost: {
      en: 'Battery Pack, Rainbow Shell, 10 Beets, Solar Essence',
      pt: 'Conjunto de Pilhas, Concha Arco-Íris, 10 Beterrabas, Essência Solar',
    },
    howToGet: [
      {
        en: 'Walk left from the Bus Stop into the dark road tunnel and put a Battery Pack inside the hidden lockbox on the wall.',
        pt: 'Ande para a esquerda do Ponto de Ônibus até dentro do túnel escuro e coloque um Conjunto de Pilhas na caixa oculta na parede.',
      },
      {
        en: 'Place a Rainbow Shell inside the wooden box on the Railroad train platform.',
        pt: 'Coloque uma Concha Arco-Íris dentro da caixa de madeira na plataforma da Estação de Trem.',
      },
      {
        en: 'Place 10 Beets inside Mayor Lewis’s fridge, then interact with the Sand Dragon skull in Calico Desert while holding a Solar Essence.',
        pt: 'Coloque 10 Beterrabas na geladeira do Prefeito Lewis e depois interaja com o crânio do Dragão de Areia no Deserto Calico segurando uma Essência Solar.',
      },
      {
        en: 'Inspect the lumber pile next to your Farmhouse to collect your Club Card.',
        pt: 'Examine a pilha de lenha ao lado da sua casa na fazenda para pegar o Cartão do Clube.',
      },
    ],
  },
  {
    id: 'special_charm',
    category: 'special_item',
    iconKey: 'special_charm',
    name: { en: 'Special Charm', pt: 'Amuleto Especial' },
    effect: {
      en: 'Permanently boosts your daily luck by +0.025 every single day.',
      pt: 'Aumenta sua sorte diária permanentemente em +0,025 todos os dias.',
    },
    sourceSummary: {
      en: 'Secret Note #20 (Joja Truck Driver)',
      pt: 'Recado Secreto #20 (Motorista do Caminhão Joja)',
    },
    locationHint: {
      en: 'East of JojaMart / Movie Theater',
      pt: 'Ao lado do Mercado Joja / Cinema',
    },
    cost: {
      en: 'Secret Note #20 + 1 Rabbit’s Foot',
      pt: 'Recado Secreto #20 + 1 Pé de Coelho',
    },
    howToGet: [
      {
        en: 'First unlock the Magnifying Glass and find Secret Note #20 (following its directional arrows around Town Square).',
        pt: 'Primeiro desbloqueie a Lupa e encontre o Recado Secreto #20 (que mostra setas partindo da Praça da Vila).',
      },
      {
        en: 'Walk to the delivery truck parked next to JojaMart (or the Movie Theater) and interact with the driver’s window.',
        pt: 'Vá até o caminhão de entregas estacionado ao lado do Mercado Joja (ou Cinema) e interaja com a janela do motorista.',
      },
      {
        en: 'Give him a Rabbit’s Foot when prompted to receive the Special Charm.',
        pt: 'Entregue um Pé de Coelho quando ele pedir para receber o Amuleto Especial.',
      },
    ],
  },
  {
    id: 'skull_key',
    category: 'special_item',
    iconKey: 'skull_key',
    name: { en: 'Skull Key', pt: 'Chave de Caveira' },
    effect: {
      en: 'Unlocks the Skull Cavern in the Calico Desert and the Junimo Kart arcade cabinet in the Saloon.',
      pt: 'Abre a Caverna da Caveira no Deserto Calico e o fliperama Junimo Kart no Saloon Fruta Estrelar.',
    },
    sourceSummary: {
      en: 'Chest on Floor 120 of The Mines',
      pt: 'Baú no Andar 120 das Minas',
    },
    locationHint: {
      en: 'The Mines — Floor 120',
      pt: 'As Minas — Andar 120',
    },
    cost: {
      en: 'Reach bottom of The Mines (120)',
      pt: 'Chegar ao fundo das Minas (120)',
    },
    howToGet: [
      {
        en: 'Descend all the way down to Floor 120 of The Mines in the Mountains.',
        pt: 'Desça até o Andar 120 das Minas na região da Montanha.',
      },
      {
        en: 'Open the treasure chest at the bottom of the cavern to receive the Skull Key.',
        pt: 'Abra o baú do tesouro no último andar para pegar a Chave de Caveira.',
      },
    ],
  },
  {
    id: 'magnifying_glass',
    category: 'special_item',
    iconKey: 'magnifying_glass',
    name: { en: 'Magnifying Glass', pt: 'Lupa' },
    effect: {
      en: 'Allows you to discover Secret Notes across the Valley (and Journal Scraps on Ginger Island).',
      pt: 'Permite encontrar Recados Secretos pelo Vale (e Páginas do Diário na Ilha Gengibre).',
    },
    sourceSummary: {
      en: 'Quest: A Winter Mystery',
      pt: 'Missão: Um Mistério de Inverno',
    },
    locationHint: {
      en: 'Bush left of the Community Center Playground',
      pt: 'Arbusto ao lado do Parquinho (Centro Comunitário)',
    },
    cost: {
      en: 'Enter Bus Stop in Winter (6 AM – 4 PM)',
      pt: 'Ir ao Ponto de Ônibus no Inverno (06:00 – 16:00)',
    },
    howToGet: [
      {
        en: 'Walk from the Farm to the Bus Stop during Winter between 6:00 AM and 4:00 PM to startle a Shadow Guy who runs into town.',
        pt: 'Saia da Fazenda para o Ponto de Ônibus no Inverno entre 06:00 e 16:00 para ver uma figura sombria fugindo para a vila.',
      },
      {
        en: 'Follow his footprints in the snow into Pelican Town and north toward the Playground next to the Community Center.',
        pt: 'Siga as pegadas na neve entrando na Vila Pelicanos e subindo até o parquinho ao lado do Centro Comunitário.',
      },
      {
        en: 'Shake the bush to the left of the Playground to scare Krobus out and collect the Magnifying Glass.',
        pt: 'Balance o arbusto à esquerda do parquinho para encontrar Krobus escondido e receber a Lupa.',
      },
    ],
  },
  {
    id: 'dark_talisman',
    category: 'special_item',
    iconKey: 'dark_talisman',
    name: { en: 'Dark Talisman', pt: 'Talismã das Trevas' },
    effect: {
      en: 'Removes the arcane barrier blocking the cave to the Witch’s Swamp at the Railroad.',
      pt: 'Remove a barreira mágica da caverna na Estação de Trem que leva ao Pântano da Bruxa.',
    },
    sourceSummary: {
      en: 'Chest in Mutant Bug Lair (Wizard Quest)',
      pt: 'Baú no Covil dos Insetos Mutantes (Missão do Mago)',
    },
    locationHint: {
      en: 'The Sewers -> Mutant Bug Lair',
      pt: 'Os Esgotos -> Covil dos Insetos Mutantes',
    },
    cost: {
      en: 'Complete Community Center or Joja + Rusty Key',
      pt: 'Completar Centro Comunitário ou Joja + Chave Enferrujada',
    },
    howToGet: [
      {
        en: 'After completing the Community Center (or Joja Warehouse), visit the Railroad to trigger the Wizard’s cutscene asking for his Magic Ink.',
        pt: 'Após concluir o Centro Comunitário (ou Armazém Joja), vá até a Estação de Trem para iniciar a cena do Mago pedindo a Tinta Mágica.',
      },
      {
        en: 'Enter The Sewers and speak to Krobus, who opens the portal to the Mutant Bug Lair in the northwest corner.',
        pt: 'Entre nos Esgotos e converse com Krobus para que ele abra o portal do Covil dos Insetos Mutantes.',
      },
      {
        en: 'Fight through the insects to the chest at the end of the lair and claim the Dark Talisman.',
        pt: 'Atravesse o covil derrotando os insetos até o baú no fundo para pegar o Talismã das Trevas.',
      },
    ],
  },
  {
    id: 'magic_ink',
    category: 'special_item',
    iconKey: 'magic_ink',
    name: { en: 'Magic Ink', pt: 'Tinta Mágica' },
    effect: {
      en: 'Returned to the Wizard to permanently unlock magical farm buildings: Obelisks, Junimo Huts, and the Gold Clock.',
      pt: 'Devolvida ao Mago para desbloquear construções mágicas na fazenda: Obeliscos, Cabana dos Junimos e Relógio Dourado.',
    },
    sourceSummary: {
      en: 'Witch’s Hut (Witch’s Swamp)',
      pt: 'Cabana da Bruxa (Pântano da Bruxa)',
    },
    locationHint: {
      en: 'Railroad Cave -> Witch’s Swamp -> Witch’s Hut',
      pt: 'Caverna da Estação -> Pântano da Bruxa -> Cabana',
    },
    cost: {
      en: 'Dark Talisman + 1 Void Mayonnaise',
      pt: 'Talismã das Trevas + 1 Maionese Nula',
    },
    howToGet: [
      {
        en: 'Bring the Dark Talisman to the blocked cave at the Railroad to enter the Witch’s Swamp.',
        pt: 'Leve o Talismã das Trevas até a caverna bloqueada na Estação de Trem para entrar no Pântano da Bruxa.',
      },
      {
        en: 'Give 1 Void Mayonnaise (fished in the swamp or crafted from a Void Egg) to the Goblin Henchman guarding the bridge.',
        pt: 'Entregue 1 Maionese Nula (que você pode pescar no próprio pântano ou fazer com Ovo Nulo) ao capanga Goblin na ponte.',
      },
      {
        en: 'Enter the Witch’s Hut, pick up the Magic Ink from the table, and return it to the Wizard’s Tower (or use the teleport rune).',
        pt: 'Entre na Cabana da Bruxa, pegue a Tinta Mágica sobre a mesa e entregue-a ao Mago (ou use a runa de teleporte).',
      },
    ],
  },
  {
    id: 'bears_knowledge',
    category: 'special_item',
    iconKey: 'bears_knowledge',
    name: { en: 'Bear’s Knowledge', pt: 'Conhecimento do Urso' },
    effect: {
      en: 'Permanently triples (3×) the sell price of Blackberries and Salmonberries.',
      pt: 'Triplica (3×) permanentemente o preço de venda de Amoras e Amorasinhas.',
    },
    sourceSummary: {
      en: 'Secret Note #23 (Bear in Secret Woods)',
      pt: 'Recado Secreto #23 (Urso no Bosque Secreto)',
    },
    locationHint: {
      en: 'Secret Woods (6:00 AM – 7:00 PM)',
      pt: 'Bosque Secreto (06:00 – 19:00)',
    },
    cost: {
      en: 'Secret Note #23 + 1 Maple Syrup',
      pt: 'Recado Secreto #23 + 1 Xarope de Ácer',
    },
    howToGet: [
      {
        en: 'Find Secret Note #23 after unlocking the Magnifying Glass.',
        pt: 'Encontre o Recado Secreto #23 após desbloquear a Lupa.',
      },
      {
        en: 'Carry 1 Maple Syrup into the Secret Woods (requires Steel Axe to break the hardwood log blocking the entrance) between 6:00 AM and 7:00 PM.',
        pt: 'Leve 1 Xarope de Ácer ao Bosque Secreto (precisa do Machado de Aço para quebrar o tronco da entrada) entre 06:00 e 19:00.',
      },
      {
        en: 'Trigger the cutscene with the friendly Bear to permanently learn Bear’s Knowledge.',
        pt: 'Ative a cena com o Urso amigável para aprender o Conhecimento do Urso permanentemente.',
      },
    ],
  },
  {
    id: 'spring_onion_mastery',
    category: 'special_item',
    iconKey: 'spring_onion_mastery',
    name: { en: 'Spring Onion Mastery', pt: 'Maestria em Cebolinha' },
    effect: {
      en: 'Permanently multiplies the sell price of Spring Onions by 5×.',
      pt: 'Multiplica permanentemente por 5× o preço de venda das Cebolinhas.',
    },
    sourceSummary: {
      en: 'Jas & Vincent 8-Heart Event',
      pt: 'Evento de 8 Corações da Jas e do Vincent',
    },
    locationHint: {
      en: 'Cindersap Forest (Spring, Sunny, 6 AM – 5 PM)',
      pt: 'Floresta Cinzaseiva (Primavera, Sol, 06:00 – 17:00)',
    },
    cost: {
      en: '8+ Hearts with both Jas and Vincent',
      pt: '8+ Corações com Jas e Vincent',
    },
    howToGet: [
      {
        en: 'Reach at least 8 Hearts of friendship with both Jas and Vincent.',
        pt: 'Alcance pelo menos 8 Corações de amizade tanto com a Jas quanto com o Vincent.',
      },
      {
        en: 'Enter Cindersap Forest from the Farm or Town on a sunny Spring day between 6:00 AM and 5:00 PM.',
        pt: 'Entre na Floresta Cinzaseiva em um dia ensolarado de Primavera entre 06:00 e 17:00.',
      },
      {
        en: 'Watch the kids show you how to clean Spring Onions properly to unlock Spring Onion Mastery.',
        pt: 'Assista às crianças ensinando como limpar cebolinhas corretamente para ganhar a Maestria em Cebolinha.',
      },
    ],
  },
  {
    id: 'key_to_the_town',
    category: 'special_item',
    iconKey: 'key_to_the_town',
    name: { en: 'Key to the Town', pt: 'Chave da Vila' },
    effect: {
      en: 'Lets you unlock and enter almost every building in Pelican Town at any time of day or night.',
      pt: 'Permite abrir e entrar em quase todas as casas e lojas da Vila Pelicanos a qualquer hora do dia ou da noite.',
    },
    sourceSummary: {
      en: 'Qi’s Walnut Room (Ginger Island)',
      pt: 'Sala de Nozes do Qi (Ilha Gengibre)',
    },
    locationHint: {
      en: 'Ginger Island West — Qi’s Walnut Room',
      pt: 'Oeste da Ilha Gengibre — Sala de Nozes do Qi',
    },
    cost: {
      en: '20 Qi Gems (requires 100 Golden Walnuts)',
      pt: '20 Gemas Qi (requer 100 Nozes Douradas)',
    },
    howToGet: [
      {
        en: 'Collect 100 Golden Walnuts across Ginger Island to open Qi’s Walnut Room on the western cliff.',
        pt: 'Colete 100 Nozes Douradas na Ilha Gengibre para abrir a Sala de Nozes do Qi no penhasco oeste.',
      },
      {
        en: 'Complete Mr. Qi’s Special Orders to earn Qi Gems.',
        pt: 'Conclua os Pedidos Especiais do Sr. Qi para acumular Gemas Qi.',
      },
      {
        en: 'Purchase the Key to the Town from the perfection/reward terminal for 20 Qi Gems.',
        pt: 'Compre a Chave da Vila na máquina de recompensas da sala por 20 Gemas Qi.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 19 Power Books (Stardew Valley 1.6)
  // ---------------------------------------------------------------------------
  {
    id: 'price_catalogue',
    category: 'power_book',
    iconKey: 'price_catalogue',
    isNew16: true,
    name: { en: 'Price Catalogue', pt: 'Catálogo de Preços' },
    effect: {
      en: 'Shows the exact sell price of items directly in their inventory tooltip.',
      pt: 'Mostra o valor exato de venda dos itens diretamente na descrição ao passar o cursor.',
    },
    sourceSummary: {
      en: 'Bookseller (3,000g)',
      pt: 'Vendedor de Livros (3.000g)',
    },
    locationHint: {
      en: 'Behind JojaMart / Movie Theater (Bookseller Days)',
      pt: 'Atrás do Mercado Joja / Cinema (Dias do Vendedor)',
    },
    cost: {
      en: '3,000g',
      pt: '3.000g',
    },
    howToGet: [
      {
        en: 'Check your calendar for the hot-air balloon icon marking the two days each season when the Bookseller visits.',
        pt: 'Confira no calendário os dois dias de balão em cada estação em que o Vendedor de Livros visita a vila.',
      },
      {
        en: 'Walk up the stairs behind JojaMart (or the Movie Theater) and talk to Marcello at his book stand.',
        pt: 'Suba as escadas atrás do Mercado Joja (ou Cinema) e fale com o vendedor na barraca de livros.',
      },
      {
        en: 'Buy the Price Catalogue for 3,000g (often available right from Year 1) and read it from your hotbar.',
        pt: 'Compre o Catálogo de Preços por 3.000g (geralmente disponível desde o Ano 1) e leia o livro na mão.',
      },
    ],
  },
  {
    id: 'mapping_cave_systems',
    category: 'power_book',
    iconKey: 'mapping_cave_systems',
    isNew16: true,
    name: { en: 'Mapping Cave Systems', pt: 'Mapeando Sistemas de Cavernas' },
    effect: {
      en: 'Gives a permanent 50% discount on Marlon’s Item Recovery Service at the Adventurer’s Guild.',
      pt: 'Concede desconto permanente de 50% no Serviço de Recuperação de Itens do Marlon na Guilda dos Aventureiros.',
    },
    sourceSummary: {
      en: 'Adventurer’s Guild Back Room (1,000 kills) / Bookseller Y3+',
      pt: 'Sala dos Fundos da Guilda (1.000 monstros) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Adventurer’s Guild (Back Room) or Bookseller',
      pt: 'Guilda dos Aventureiros (Fundos) ou Vendedor de Livros',
    },
    cost: {
      en: 'Free (1,000 Monster Kills) or 20,000g (Bookseller Y3+)',
      pt: 'Grátis (1.000 monstros derrotados) ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Slay at least 1,000 total monsters across any mines or caverns to unlock the door in the back of the Adventurer’s Guild.',
        pt: 'Derrote pelo menos 1.000 monstros no total para destrancar a porta no fundo da Guilda dos Aventureiros.',
      },
      {
        en: 'Walk into the back room and inspect the wooden crate/box containing Mapping Cave Systems.',
        pt: 'Entre na sala dos fundos e examine a caixa de madeira com o livro Mapeando Sistemas de Cavernas.',
      },
      {
        en: 'Starting in Year 3, it can also appear randomly in the Bookseller’s stock for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer aleatoriamente à venda no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'way_of_the_wind_1',
    category: 'power_book',
    iconKey: 'way_of_the_wind_1',
    isNew16: true,
    name: { en: 'Way Of The Wind pt. 1', pt: 'Caminho do Vento pt. 1' },
    effect: {
      en: 'Permanently increases your walking and running speed by +0.25.',
      pt: 'Aumenta permanentemente a velocidade de caminhada e corrida em +0,25.',
    },
    sourceSummary: {
      en: 'Bookseller (15,000g)',
      pt: 'Vendedor de Livros (15.000g)',
    },
    locationHint: {
      en: 'Bookseller behind JojaMart / Movie Theater',
      pt: 'Vendedor de Livros atrás do Joja / Cinema',
    },
    cost: {
      en: '15,000g',
      pt: '15.000g',
    },
    howToGet: [
      {
        en: 'Visit the Bookseller on one of his two seasonal hot-air balloon days behind JojaMart / Movie Theater.',
        pt: 'Visite o Vendedor de Livros em um dos dois dias de balão da estação atrás do Joja / Cinema.',
      },
      {
        en: 'Purchase Way Of The Wind pt. 1 for 15,000g when it appears in his rotating inventory and read it.',
        pt: 'Compre Caminho do Vento pt. 1 por 15.000g quando aparecer no estoque rotativo e leia o livro.',
      },
    ],
  },
  {
    id: 'way_of_the_wind_2',
    category: 'power_book',
    iconKey: 'way_of_the_wind_2',
    isNew16: true,
    name: { en: 'Way Of The Wind pt. 2', pt: 'Caminho do Vento pt. 2' },
    effect: {
      en: 'Further increases your running speed by another +0.25 (stacks with Part 1 for +0.5 total).',
      pt: 'Aumenta ainda mais sua velocidade em +0,25 (acumula com a Parte 1 para +0,5 no total).',
    },
    sourceSummary: {
      en: 'Bookseller (35,000g, requires Pt. 1)',
      pt: 'Vendedor de Livros (35.000g, requer Pt. 1)',
    },
    locationHint: {
      en: 'Bookseller behind JojaMart / Movie Theater',
      pt: 'Vendedor de Livros atrás do Joja / Cinema',
    },
    cost: {
      en: '35,000g (after reading Pt. 1)',
      pt: '35.000g (após ler a Pt. 1)',
    },
    howToGet: [
      {
        en: 'First obtain and read Way Of The Wind pt. 1.',
        pt: 'Primeiro obtenha e leia o livro Caminho do Vento pt. 1.',
      },
      {
        en: 'On a subsequent Bookseller visit, Part 2 can appear in his stock for 35,000g.',
        pt: 'Em uma visita seguinte do Vendedor de Livros, a Parte 2 pode aparecer à venda por 35.000g.',
      },
    ],
  },
  {
    id: 'monster_compendium',
    category: 'power_book',
    iconKey: 'monster_compendium',
    isNew16: true,
    name: { en: 'Monster Compendium', pt: 'Compêndio de Monstros' },
    effect: {
      en: 'Gives all monsters a permanent 3% chance to drop double loot (stacks with the Burglar’s Ring).',
      pt: 'Dá a todos os monstros 3% de chance de derrubar espólios em dobro (acumula com o Anel de Ladrão).',
    },
    sourceSummary: {
      en: 'Monster Drop (10+ kills) / Bookseller Y3+',
      pt: 'Drop de Monstros (10+ abates) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Mines / Skull Cavern / Volcano or Bookseller',
      pt: 'Minas / Caverna da Caveira / Vulcão ou Vendedor',
    },
    cost: {
      en: 'Monster Drop or 20,000g (Bookseller Y3+)',
      pt: 'Espólio de Monstro ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'After defeating at least 10 total monsters, every monster you slay has a small drop chance (increasing slightly as your kill count grows).',
        pt: 'Após derrotar pelo menos 10 monstros no total, qualquer monstro abatido tem chance de derrubar o livro (a chance cresce com o total de abates).',
      },
      {
        en: 'Starting in Year 3, it may also appear for sale at the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer à venda no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'friendship_101',
    category: 'power_book',
    iconKey: 'friendship_101',
    isNew16: true,
    name: { en: 'Friendship 101', pt: 'Amizade 101' },
    effect: {
      en: 'Increases friendship gained with villagers by +10% (hearts fill faster from gifts and talking).',
      pt: 'Aumenta em +10% a amizade ganha com aldeões ao conversar e entregar presentes.',
    },
    sourceSummary: {
      en: 'Lewis’s Prize Machine (9th Prize) / Bookseller Y3+',
      pt: 'Máquina de Prêmios do Lewis (9º prêmio) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Mayor’s Manor (Prize Machine) or Bookseller',
      pt: 'Mansão do Prefeito (Máquina de Prêmios) ou Vendedor',
    },
    cost: {
      en: '9 Prize Tickets or 20,000g (Bookseller Y3+)',
      pt: '9 Cupons de Prêmio ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Complete Help Wanted board quests and Special Orders or win festivals to earn Prize Tickets.',
        pt: 'Conclua missões do mural "Precisa-se de Ajuda", Pedidos Especiais ou festivais para ganhar Cupons de Prêmio.',
      },
      {
        en: 'Insert Prize Tickets into the Prize Machine inside Mayor Lewis’s Manor — Friendship 101 is guaranteed as the 9th prize.',
        pt: 'Use os cupons na Máquina de Prêmios dentro da Mansão do Prefeito Lewis — Amizade 101 é garantido no 9º prêmio.',
      },
      {
        en: 'From Year 3 onward, it can also appear at the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'jack_be_nimble',
    category: 'power_book',
    iconKey: 'jack_be_nimble',
    isNew16: true,
    name: { en: 'Jack Be Nimble, Jack Be Thick', pt: 'Ligeirinho e Robusto' },
    effect: {
      en: 'Grants a permanent +1 Defense stat boost against all enemy hits.',
      pt: 'Concede permanentemente +1 de Defesa contra ataques de inimigos.',
    },
    sourceSummary: {
      en: 'Artifact Spots (Hoe) / Bookseller Y3+',
      pt: 'Pontos de Artefato (Enxada) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Artifact Spots across the Valley or Bookseller',
      pt: 'Minhoquinhas no chão pelo Vale ou Vendedor',
    },
    cost: {
      en: 'Dig Artifact Spots or 20,000g (Bookseller Y3+)',
      pt: 'Cavar Pontos de Artefato ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Hoe wriggling Artifact Spots ("worms") across the Valley; drop odds gradually rise the more spots you dig up.',
        pt: 'Cave os Pontos de Artefato ("minhoquinhas") pelo Vale com a enxada; a chance aumenta conforme você cava mais pontos.',
      },
      {
        en: 'Starting in Year 3, it can also be purchased from the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'woodys_secret',
    category: 'power_book',
    iconKey: 'woodys_secret',
    isNew16: true,
    name: { en: 'Woody’s Secret', pt: 'O Segredo de Lenho' },
    effect: {
      en: 'Gives felled trees a 5% chance to drop double wood.',
      pt: 'Dá às árvores derrubadas 5% de chance de renderem o dobro de madeira.',
    },
    sourceSummary: {
      en: 'Chopping Trees (20+ felled) / Bookseller Y3+',
      pt: 'Cortar Árvores (20+ derrubadas) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Any Tree in the Valley or Bookseller',
      pt: 'Qualquer Árvore do Vale ou Vendedor',
    },
    cost: {
      en: 'Chop 20+ trees or 20,000g (Bookseller Y3+)',
      pt: 'Cortar 20+ árvores ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Chop down at least 20 trees; afterward, felling trees has a small drop chance that grows as you chop more.',
        pt: 'Derrube pelo menos 20 árvores; depois disso, cortar árvores passa a ter chance de derrubar o livro.',
      },
      {
        en: 'Starting in Year 3, it may also appear at the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode ser comprado no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'raccoon_journal',
    category: 'power_book',
    iconKey: 'raccoon_journal',
    isNew16: true,
    name: { en: 'Raccoon Journal', pt: 'Diário de Guaxinim' },
    effect: {
      en: 'Increases the chance to find Mixed Seeds and Mixed Flower Seeds when cutting weeds with a scythe.',
      pt: 'Aumenta a chance de obter Sementes Mistas e Sementes de Flores Mistas ao cortar ervas daninhas.',
    },
    sourceSummary: {
      en: '2nd Raccoon Request / Raccoon Shop (999 Fiber)',
      pt: '2º Pedido do Guaxinim / Loja da Guaxinim (999 Fibras)',
    },
    locationHint: {
      en: 'Giant Stump in Cindersap Forest',
      pt: 'Toco Gigante na Floresta Cinzaseiva',
    },
    cost: {
      en: 'Complete 2nd Raccoon Request (or 999 Fiber)',
      pt: 'Concluir 2º Pedido do Guaxinim (ou 999 Fibras)',
    },
    howToGet: [
      {
        en: 'Repair the Giant Stump in Cindersap Forest (100 Hardwood) after the windstorm event so the Raccoon family moves in.',
        pt: 'Repare o Toco Gigante na Floresta Cinzaseiva (100 Madeiras de Lei) após a tempestade para a família de guaxinins se mudar.',
      },
      {
        en: 'Complete the Raccoon’s 1st and 2nd bundle-style item requests — Raccoon Journal is the reward for the 2nd request (and later sold by the Raccoon Wife for 999 Fiber).',
        pt: 'Conclua o 1º e o 2º pedido do Guaxinim — o Diário de Guaxinim é a recompensa do 2º pedido (e depois pode ser trocado por 999 Fibras).',
      },
    ],
  },
  {
    id: 'jewels_of_the_sea',
    category: 'power_book',
    iconKey: 'jewels_of_the_sea',
    isNew16: true,
    name: { en: 'Jewels Of The Sea', pt: 'Joias do Mar' },
    effect: {
      en: 'Fishing Treasure Chests have a 25% chance to contain 1–6 Roe matching the fish caught.',
      pt: 'Baús de Tesouro da pesca passam a ter 25% de chance de conter 1–6 Ovas do peixe capturado.',
    },
    sourceSummary: {
      en: 'Fishing Treasure Chests (Fishing Lv 5+) / Bookseller Y3+',
      pt: 'Baús de Pesca (Pesca Nv 5+) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Fishing Treasure Chests or Bookseller',
      pt: 'Baús de Tesouro da Pesca ou Vendedor',
    },
    cost: {
      en: 'Fishing Level 5+ or 20,000g (Bookseller Y3+)',
      pt: 'Pesca Nível 5+ ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Reach Fishing Level 5, then reel in Fishing Treasure Chests during the fishing minigame (odds start ~2% and increase per chest opened).',
        pt: 'Alcance o Nível 5 de Pesca e capture Baús de Tesouro durante o minigame (a chance começa em ~2% e sobe a cada baú aberto).',
      },
      {
        en: 'From Year 3 onward, it can also appear randomly at the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'dwarvish_safety_manual',
    category: 'power_book',
    iconKey: 'dwarvish_safety_manual',
    isNew16: true,
    name: { en: 'Dwarvish Safety Manual', pt: 'Manual Anão de Segurança' },
    effect: {
      en: 'Reduces all damage you take from your own or nearby bombs by 25%.',
      pt: 'Reduz em 25% todo o dano recebido por explosões de bombas.',
    },
    sourceSummary: {
      en: 'Dwarf Shop in The Mines (4,000g) / Bookseller Y3+',
      pt: 'Loja do Anão nas Minas (4.000g) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'The Mines Entrance (East Wall) or Bookseller',
      pt: 'Entrada das Minas (Leste) ou Vendedor de Livros',
    },
    cost: {
      en: '4,000g (Dwarf) or 20,000g (Bookseller Y3+)',
      pt: '4.000g (Anão) ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Break the rock blocking the eastern passage inside The Mines entrance (or use a Cherry Bomb) and unlock the Dwarvish Translation Guide.',
        pt: 'Quebre a pedra que bloqueia a passagem leste na entrada das Minas (ou use uma Bomba Cereja) e tenha o Guia da Linguagem Anã.',
      },
      {
        en: 'Buy the Dwarvish Safety Manual directly from the Dwarf for 4,000g (or from the Bookseller in Year 3+ for 20,000g).',
        pt: 'Compre o Manual Anão de Segurança diretamente com o Anão por 4.000g (ou no Vendedor de Livros a partir do Ano 3 por 20.000g).',
      },
    ],
  },
  {
    id: 'the_art_o_crabbing',
    category: 'power_book',
    iconKey: 'the_art_o_crabbing',
    isNew16: true,
    name: { en: 'The Art O’ Crabbing', pt: 'A Arte de Pescar Caranguejos' },
    effect: {
      en: 'Gives all Crab Pots a 25% chance to yield double items when harvested.',
      pt: 'Dá aos Covos de Caranguejo 25% de chance de renderem o dobro de itens ao coletar.',
    },
    sourceSummary: {
      en: 'SquidFest Iridium Prize (Winter 12–13) / Bookseller Y3+',
      pt: 'Prêmio de Irídio no Festival da Lula (Inv 12–13) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'The Beach (SquidFest, Winter 12–13) or Bookseller',
      pt: 'A Praia (Festival da Lula, Inverno 12–13) ou Vendedor',
    },
    cost: {
      en: 'Catch 8+ Squids (Day 1) or 10+ (Day 2), or 20,000g (Y3+)',
      pt: '8+ Lulas no Dia 1 ou 10+ no Dia 2, ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Visit The Beach during SquidFest on Winter 12 or Winter 13 and fish for Squids all day.',
        pt: 'Vá até a Praia durante o Festival da Lula nos dias 12 ou 13 de Inverno e pesque Lulas.',
      },
      {
        en: 'Reach the Iridium reward tier (8 Squids on Winter 12 or 10 Squids on Winter 13) and claim The Art O’ Crabbing from the prize booth.',
        pt: 'Atinja a meta de Irídio (8 Lulas no dia 12 ou 10 no dia 13) e resgate o livro na barraca de prêmios.',
      },
      {
        en: 'Starting in Year 3, it can also appear at the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'the_alleyway_buffet',
    category: 'power_book',
    iconKey: 'the_alleyway_buffet',
    isNew16: true,
    name: { en: 'The Alleyway Buffet', pt: 'O Banquete do Beco' },
    effect: {
      en: 'Gives a significantly higher chance of finding items inside town trash cans.',
      pt: 'Aumenta bastante a chance de encontrar itens úteis ao vasculhar as latas de lixo da vila.',
    },
    sourceSummary: {
      en: 'Secret Golden Trash Can (North of Blacksmith)',
      pt: 'Lixeira Dourada Secreta (Norte do Ferreiro)',
    },
    locationHint: {
      en: 'Pelican Town — Hidden path north of Clint’s Blacksmith',
      pt: 'Vila Pelicanos — Caminho oculto ao norte do Ferreiro',
    },
    cost: {
      en: 'Steel Axe + Steel Pickaxe (to clear secret path)',
      pt: 'Machado de Aço + Picareta de Aço (para abrir caminho)',
    },
    howToGet: [
      {
        en: 'Walk just north of Clint’s Blacksmith beside the minecart track and slip right through the hidden gap behind the first tree’s leaves.',
        pt: 'Vá logo ao norte do Ferreiro (perto do carrinho da mina) e passe pela fresta escondida na cerca atrás das folhas da primeira árvore.',
      },
      {
        en: 'Follow the narrow secret path right and break the hardwood log and boulder (Steel tools required).',
        pt: 'Siga o caminho secreto para a direita e quebre o tronco e a pedra grande (precisa de ferramentas de Aço).',
      },
      {
        en: 'Search the shiny Golden Trash Can at the end to pull out The Alleyway Buffet.',
        pt: 'Vasculhe a Lixeira Dourada escondida no final para pegar O Banquete do Beco.',
      },
    ],
  },
  {
    id: 'the_diamond_hunter',
    category: 'power_book',
    iconKey: 'the_diamond_hunter',
    isNew16: true,
    name: { en: 'The Diamond Hunter', pt: 'O Caçador de Diamantes' },
    effect: {
      en: 'Gives all stones a 0.66% chance to drop a Diamond when mined by hand with a pickaxe.',
      pt: 'Dá a todas as pedras 0,66% de chance de derrubar um Diamante ao minerar manualmente com a picareta.',
    },
    sourceSummary: {
      en: 'Volcano Dwarf Shop (10 Diamonds)',
      pt: 'Anão do Vulcão (10 Diamantes)',
    },
    locationHint: {
      en: 'Ginger Island — Volcano Dungeon Floor 5',
      pt: 'Ilha Gengibre — Andar 5 da Masmorra do Vulcão',
    },
    cost: {
      en: '10 Diamonds (requires Dwarvish Translation Guide)',
      pt: '10 Diamantes (requer Guia da Linguagem Anã)',
    },
    howToGet: [
      {
        en: 'Reach Floor 5 of the Volcano Dungeon on Ginger Island (where the Volcano Dwarf runs his shop).',
        pt: 'Chegue ao Andar 5 da Masmorra do Vulcão na Ilha Gengibre, onde fica a loja do Anão do Vulcão.',
      },
      {
        en: 'Make sure you have the Dwarvish Translation Guide unlocked, then trade 10 Diamonds for The Diamond Hunter.',
        pt: 'Com o Guia da Linguagem Anã desbloqueado, troque 10 Diamantes pelo livro O Caçador de Diamantes.',
      },
    ],
  },
  {
    id: 'book_of_mysteries',
    category: 'power_book',
    iconKey: 'book_of_mysteries',
    isNew16: true,
    name: { en: 'Book Of Mysteries', pt: 'Livro dos Mistérios' },
    effect: {
      en: 'Increases your chance of finding Mystery Boxes and Golden Mystery Boxes across all activities.',
      pt: 'Aumenta a chance de encontrar Caixas Misteriosas e Caixas Misteriosas Douradas em todas as atividades.',
    },
    sourceSummary: {
      en: 'Mystery Boxes & Golden Mystery Boxes',
      pt: 'Caixas Misteriosas e Caixas Douradas',
    },
    locationHint: {
      en: 'Clint’s Blacksmith (Geode Crusher / Opening Boxes)',
      pt: 'Ferreiro Clint (Abrindo Caixas Misteriosas)',
    },
    cost: {
      en: 'Open Mystery Boxes at Clint’s (25g each)',
      pt: 'Abrir Caixas Misteriosas no Clint (25g cada)',
    },
    howToGet: [
      {
        en: 'Collect Mystery Boxes from mining, fishing chests, monster drops, chopping trees, or artifact spots after Mr. Qi’s cutscene.',
        pt: 'Consiga Caixas Misteriosas minerando, pescando, derrubando árvores ou derrotando monstros após a cena do Sr. Qi.',
      },
      {
        en: 'Have Clint crack open Mystery Boxes or Golden Mystery Boxes until the Book Of Mysteries drops.',
        pt: 'Peça para o Clint abrir Caixas Misteriosas ou Caixas Misteriosas Douradas até o Livro dos Mistérios sair.',
      },
    ],
  },
  {
    id: 'horse_the_book',
    category: 'power_book',
    iconKey: 'horse_the_book',
    isNew16: true,
    name: { en: 'Horse: The Book', pt: 'Cavalo: O Livro' },
    effect: {
      en: 'Grants a permanent +0.5 speed boost whenever you are riding your horse.',
      pt: 'Concede +0,5 de velocidade permanente sempre que você estiver montado no seu cavalo.',
    },
    sourceSummary: {
      en: 'Bookseller (25,000g)',
      pt: 'Vendedor de Livros (25.000g)',
    },
    locationHint: {
      en: 'Bookseller behind JojaMart / Movie Theater',
      pt: 'Vendedor de Livros atrás do Joja / Cinema',
    },
    cost: {
      en: '25,000g',
      pt: '25.000g',
    },
    howToGet: [
      {
        en: 'Visit the Bookseller on his hot-air balloon dates marked on the town calendar.',
        pt: 'Visite o Vendedor de Livros nas datas com ícone de balão no calendário da vila.',
      },
      {
        en: 'Buy Horse: The Book for 25,000g when it appears in his stock and read it.',
        pt: 'Compre Cavalo: O Livro por 25.000g quando aparecer no estoque e leia-o para ganhar o bônus.',
      },
    ],
  },
  {
    id: 'treasure_appraisal_guide',
    category: 'power_book',
    iconKey: 'treasure_appraisal_guide',
    isNew16: true,
    name: { en: 'Treasure Appraisal Guide', pt: 'Guia de Avaliação de Tesouros' },
    effect: {
      en: 'Permanently increases the sell price of all Artifacts by 3× (300%).',
      pt: 'Aumenta permanentemente em 3× (300%) o valor de venda de todos os Artefatos.',
    },
    sourceSummary: {
      en: 'Artifact Troves (~3.6%) / Bookseller Y3+',
      pt: 'Tesouros de Artefato (~3,6%) / Vendedor Ano 3+',
    },
    locationHint: {
      en: 'Clint’s Blacksmith (Artifact Troves) or Bookseller',
      pt: 'Ferreiro Clint (Tesouros de Artefato) ou Vendedor',
    },
    cost: {
      en: 'Open Artifact Troves (5 Omni Geodes at Desert Trader) or 20,000g (Y3+)',
      pt: 'Abrir Tesouros de Artefato (5 Omnigeodos no Deserto) ou 20.000g (Ano 3+)',
    },
    howToGet: [
      {
        en: 'Trade Omni Geodes for Artifact Troves at the Desert Trader (5 Omni Geodes each) or find troves in Skull Cavern.',
        pt: 'Troque Omnigeodos por Tesouros de Artefato com o Comerciante do Deserto (5 cada) ou encontre-os na Caverna da Caveira.',
      },
      {
        en: 'Have Clint crack open Artifact Troves (~3.57% chance) until you obtain Treasure Appraisal Guide.',
        pt: 'Peça ao Clint para abrir os Tesouros de Artefato (~3,57% de chance) até conseguir o Guia de Avaliação de Tesouros.',
      },
      {
        en: 'Starting in Year 3, it may also appear at the Bookseller for 20,000g.',
        pt: 'A partir do Ano 3, também pode aparecer no Vendedor de Livros por 20.000g.',
      },
    ],
  },
  {
    id: 'ol_slitherlegs',
    category: 'power_book',
    iconKey: 'ol_slitherlegs',
    isNew16: true,
    name: { en: 'Ol’ Slitherlegs', pt: 'Velho Desliza-Pernas' },
    effect: {
      en: 'Reduces the movement speed penalty when walking through tall grass and crops by ~67%.',
      pt: 'Reduz em ~67% a lentidão ao caminhar por dentro de grama alta e plantações.',
    },
    sourceSummary: {
      en: 'Bookseller (25,000g)',
      pt: 'Vendedor de Livros (25.000g)',
    },
    locationHint: {
      en: 'Bookseller behind JojaMart / Movie Theater',
      pt: 'Vendedor de Livros atrás do Joja / Cinema',
    },
    cost: {
      en: '25,000g',
      pt: '25.000g',
    },
    howToGet: [
      {
        en: 'Visit the Bookseller on his hot-air balloon days behind JojaMart / Movie Theater.',
        pt: 'Visite o Vendedor de Livros nos dias de balão atrás do Mercado Joja / Cinema.',
      },
      {
        en: 'Purchase Ol’ Slitherlegs for 25,000g when it appears in his stock and read it.',
        pt: 'Compre Velho Desliza-Pernas por 25.000g quando aparecer no estoque e leia o livro.',
      },
    ],
  },
  {
    id: 'animal_catalogue',
    category: 'power_book',
    iconKey: 'animal_catalogue',
    isNew16: true,
    name: { en: 'Animal Catalogue', pt: 'Catálogo de Animais' },
    effect: {
      en: 'Lets you buy animal supplies and livestock at Marnie’s Ranch even when Marnie is away from the counter.',
      pt: 'Permite comprar animais e suprimentos no Rancho da Marnie mesmo quando ela não estiver no balcão (desde que o rancho esteja aberto).',
    },
    sourceSummary: {
      en: 'Marnie’s Ranch (5,000g, Year 2+)',
      pt: 'Rancho da Marnie (5.000g, Ano 2+)',
    },
    locationHint: {
      en: 'Cindersap Forest — Marnie’s Ranch',
      pt: 'Floresta Cinzaseiva — Rancho da Marnie',
    },
    cost: {
      en: '5,000g (starting Year 2)',
      pt: '5.000g (a partir do Ano 2)',
    },
    howToGet: [
      {
        en: 'Starting in Year 2, visit Marnie’s Ranch in Cindersap Forest while Marnie is working at her counter (Wed–Sun, 9:00 AM – 4:00 PM).',
        pt: 'A partir do Ano 2, visite o Rancho da Marnie na Floresta Cinzaseiva quando ela estiver no balcão (Qua–Dom, 09:00 – 16:00).',
      },
      {
        en: 'Open her Supplies Shop, purchase the Animal Catalogue for 5,000g, and read it.',
        pt: 'Abra a loja de suprimentos dela, compre o Catálogo de Animais por 5.000g e leia o livro.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5 Mastery Powers (Stardew Valley 1.6 Mastery Cave)
  // ---------------------------------------------------------------------------
  {
    id: 'farming_mastery',
    category: 'mastery',
    iconKey: 'farming_mastery',
    isNew16: true,
    name: { en: 'Farming Mastery', pt: 'Maestria em Cultivo' },
    effect: {
      en: 'Unlocks the Iridium Scythe (harvests any crop!), Statue of Blessings recipe, and Golden Animal Crackers (2× animal produce permanently).',
      pt: 'Desbloqueia a Foice de Irídio (colhe qualquer plantação!), receita da Estátua das Bênçãos e Biscoitos Dourados de Animal (dobra a produção para sempre).',
    },
    sourceSummary: {
      en: 'Mastery Cave Pillar (Level 10 in all 5 skills)',
      pt: 'Pilar na Caverna da Maestria (Nível 10 em todas as 5 perícias)',
    },
    locationHint: {
      en: 'Cindersap Forest — Mastery Cave (south of Leah’s cottage)',
      pt: 'Floresta Cinzaseiva — Caverna da Maestria (sul da cabana da Leah)',
    },
    cost: {
      en: 'Level 10 in all 5 skills + 1 Mastery Point',
      pt: 'Nível 10 nas 5 habilidades + 1 Ponto de Maestria',
    },
    howToGet: [
      {
        en: 'Reach Level 10 in Farming, Mining, Foraging, Fishing, and Combat to unlock the sealed door south of Leah’s cottage in Cindersap Forest.',
        pt: 'Chegue ao Nível 10 em Cultivo, Mineração, Coleta, Pesca e Combate para abrir a porta secreta ao sul da cabana da Leah na Floresta Cinzaseiva.',
      },
      {
        en: 'Earn XP in any skill until the Mastery bar fills to gain a Mastery Point.',
        pt: 'Ganhe experiência em qualquer atividade até preencher a barra da caverna e conquistar um Ponto de Maestria.',
      },
      {
        en: 'Interact with the Farming Mastery pillar inside the Mastery Cave to claim your Iridium Scythe and recipes.',
        pt: 'Interaja com o pilar de Cultivo dentro da Caverna da Maestria para resgatar a Foice de Irídio e as receitas.',
      },
    ],
  },
  {
    id: 'mining_mastery',
    category: 'mastery',
    iconKey: 'mining_mastery',
    isNew16: true,
    name: { en: 'Mining Mastery', pt: 'Maestria em Mineração' },
    effect: {
      en: 'Unlocks the Statue of the Dwarf King recipe, Heavy Furnace recipe (smelts 25 ore at once), and double gems from gem-bearing rocks.',
      pt: 'Desbloqueia a receita da Estátua do Rei Anão, Fornalha Pesada (funde 25 minérios por vez) e gemas em dobro em rochas de gemas.',
    },
    sourceSummary: {
      en: 'Mastery Cave Pillar (Level 10 in all 5 skills)',
      pt: 'Pilar na Caverna da Maestria (Nível 10 em todas as 5 perícias)',
    },
    locationHint: {
      en: 'Cindersap Forest — Mastery Cave',
      pt: 'Floresta Cinzaseiva — Caverna da Maestria',
    },
    cost: {
      en: 'Level 10 in all 5 skills + 1 Mastery Point',
      pt: 'Nível 10 nas 5 habilidades + 1 Ponto de Maestria',
    },
    howToGet: [
      {
        en: 'Achieve Level 10 in all five skills to enter the Mastery Cave in Cindersap Forest.',
        pt: 'Alcance o Nível 10 nas cinco perícias para desbloquear a Caverna da Maestria na Floresta Cinzaseiva.',
      },
      {
        en: 'Fill the Mastery XP bar and spend 1 Mastery Point at the Mining Mastery pillar inside the cave.',
        pt: 'Encha a barra de Maestria e gaste 1 Ponto de Maestria no pilar de Mineração dentro da caverna.',
      },
    ],
  },
  {
    id: 'foraging_mastery',
    category: 'mastery',
    iconKey: 'foraging_mastery',
    isNew16: true,
    name: { en: 'Foraging Mastery', pt: 'Maestria em Coleta' },
    effect: {
      en: 'Unlocks Mystic Tree Seed & Treasure Totem crafting recipes, plus Golden Mystery Boxes can now drop while playing.',
      pt: 'Desbloqueia receitas da Semente de Árvore Mística e Totem do Tesouro, além de liberar o drop de Caixas Misteriosas Douradas.',
    },
    sourceSummary: {
      en: 'Mastery Cave Pillar (Level 10 in all 5 skills)',
      pt: 'Pilar na Caverna da Maestria (Nível 10 em todas as 5 perícias)',
    },
    locationHint: {
      en: 'Cindersap Forest — Mastery Cave',
      pt: 'Floresta Cinzaseiva — Caverna da Maestria',
    },
    cost: {
      en: 'Level 10 in all 5 skills + 1 Mastery Point',
      pt: 'Nível 10 nas 5 habilidades + 1 Ponto de Maestria',
    },
    howToGet: [
      {
        en: 'Achieve Level 10 in all five skills to unlock the Mastery Cave south of Leah’s cottage.',
        pt: 'Alcance o Nível 10 nas cinco perícias para abrir a Caverna da Maestria ao sul da cabana da Leah.',
      },
      {
        en: 'Fill the Mastery XP bar and spend 1 Mastery Point at the Foraging Mastery pillar.',
        pt: 'Encha a barra de Maestria e gaste 1 Ponto de Maestria no pilar de Coleta.',
      },
    ],
  },
  {
    id: 'fishing_mastery',
    category: 'mastery',
    iconKey: 'fishing_mastery',
    isNew16: true,
    name: { en: 'Fishing Mastery', pt: 'Maestria em Pesca' },
    effect: {
      en: 'Grants the Advanced Iridium Rod (holds 2 bobbers/tackles!), Challenge Bait recipe (up to 3× fish), and Golden Fishing Treasure Chests.',
      pt: 'Concede a Vara de Irídio Avançada (equipa 2 anzóis!), receita da Isca de Desafio (até 3× peixes) e Baús de Pesca Dourados.',
    },
    sourceSummary: {
      en: 'Mastery Cave Pillar (Level 10 in all 5 skills)',
      pt: 'Pilar na Caverna da Maestria (Nível 10 em todas as 5 perícias)',
    },
    locationHint: {
      en: 'Cindersap Forest — Mastery Cave',
      pt: 'Floresta Cinzaseiva — Caverna da Maestria',
    },
    cost: {
      en: 'Level 10 in all 5 skills + 1 Mastery Point',
      pt: 'Nível 10 nas 5 habilidades + 1 Ponto de Maestria',
    },
    howToGet: [
      {
        en: 'Achieve Level 10 in all five skills to unlock the Mastery Cave in Cindersap Forest.',
        pt: 'Alcance o Nível 10 nas cinco perícias para abrir a Caverna da Maestria na Floresta Cinzaseiva.',
      },
      {
        en: 'Fill the Mastery XP bar and interact with the Fishing Mastery pillar to claim the Advanced Iridium Rod.',
        pt: 'Encha a barra de Maestria e interaja com o pilar de Pesca para receber a Vara de Irídio Avançada.',
      },
    ],
  },
  {
    id: 'combat_mastery',
    category: 'mastery',
    iconKey: 'combat_mastery',
    isNew16: true,
    name: { en: 'Combat Mastery', pt: 'Maestria em Combate' },
    effect: {
      en: 'Unlocks the Trinket equipment slot (Fairy Box, Parrot Egg, Frog Egg, Magic Quiver, Basilisk Paw, etc.), Anvil recipe, and Mini-Forge recipe.',
      pt: 'Desbloqueia o espaço de Berloques (Caixa de Fada, Ovo de Papagaio, Ovo de Sapo, Aljava Mágica, etc.), receita da Bigorna e da Miniforja.',
    },
    sourceSummary: {
      en: 'Mastery Cave Pillar (Level 10 in all 5 skills)',
      pt: 'Pilar na Caverna da Maestria (Nível 10 em todas as 5 perícias)',
    },
    locationHint: {
      en: 'Cindersap Forest — Mastery Cave',
      pt: 'Floresta Cinzaseiva — Caverna da Maestria',
    },
    cost: {
      en: 'Level 10 in all 5 skills + 1 Mastery Point',
      pt: 'Nível 10 nas 5 habilidades + 1 Ponto de Maestria',
    },
    howToGet: [
      {
        en: 'Achieve Level 10 in all five skills to unlock the Mastery Cave in Cindersap Forest.',
        pt: 'Alcance o Nível 10 nas cinco perícias para abrir a Caverna da Maestria na Floresta Cinzaseiva.',
      },
      {
        en: 'Fill the Mastery XP bar and spend 1 Mastery Point at the Combat Mastery pillar to unlock Trinkets and Forge recipes.',
        pt: 'Encha a barra de Maestria e gaste 1 Ponto de Maestria no pilar de Combate para liberar Berloques, Bigorna e Miniforja.',
      },
    ],
  },
];
