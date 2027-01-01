const mapping = {
    "1": {
        name: "bulbasaur",
        description: "Bulbasaur is a small, mainly turquoise amphibian Pokémon with red eyes and a green bulb on its back. It is based on a frog/toad, with the bulb resembling a plant bulb that grows into a flower as it evolves. Fushigidane (フシギダネ) combines \"fushigi\" (mystery) and \"tane\" (seed), acting as a pun on \"isn't it strange?\""
    },
    "2": {
        name: "ivysaur",
        description: "Ivysaur is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Seed Pokémon. Fushigisou (フシギソウ) combines \"fushigi\" (mystery) and \"sou\" (grass or herb), while sounding like \"it seems strange.\""
    },
    "3": {
        name: "venusaur",
        description: "Venusaur is a large, quadrupedal Pokémon with a turquoise body. It has small red eyes and several large ferns on its back and head. The plant bulb that was on the back of its previous evolutions, Bulbasaur and Ivysaur, has now bloomed into a large flower with large pink petals and a yellow center. The female has a seed in the center. Fushigibana (フシギバナ) blends \"fushigi\" (mystery) and \"hana\" (flower), which also sounds like \"a strange tale.\""
    },
    "4": {
        name: "charmander",
        description: "Charmander is a bipedal, reptilian Pokémon. Most of its body is colored orange, while its underbelly is light yellow and it has blue eyes. It has a flame at the end of its tail, which is said to signify its health. Hitokage (ヒトカゲ) combines \"hi\" (fire) and \"tokage\" (lizard), literally meaning \"salamander\" in Japanese."
    },
    "5": {
        name: "charmeleon",
        description: "Charmeleon is a Fire type Pokémon introduced in Generation 1. It is known as the Flame Pokémon. Lizardo (リザード) is simply the English word \"lizard\" written in Japanese katakana."
    },
    "6": {
        name: "charizard",
        description: "Charizard is a large dragon-like Pokémon, mainly orange in color. It has two large wings, the underside of which are turquoise. Like Charmander and Charmeleon, it has a flame at the end of its tail. Lizardon (リザードン) combines the English word \"lizard\" with \"-don,\" a common suffix for dinosaurs meaning \"tooth.\""
    },
    "7": {
        name: "squirtle",
        description: "Squirtle is a bipedal, reptilian Pokémon. It has a blue body with purple eyes, a light brown belly, and a tough red-brown shell on its back. It has a long tail that curls into a spiral. Zenigame (ゼニガメ) is the Japanese word for a young pond turtle, derived from \"zeni\" (coin) and \"kame\" (turtle)."
    },
    "8": {
        name: "wartortle",
        description: "Wartortle is a Water type Pokémon introduced in Generation 1. It is known as the Turtle Pokémon. Kameil (カメール) blends \"kame\" (turtle) with the English word \"tail.\""
    },
    "9": {
        name: "blastoise",
        description: "Blastoise is a large, bipedal, reptilian Pokémon. It has a blue body with small purple eyes, a light brown belly, and a stubby tail. It has a large brown shell with two powerful water cannons on either side, which can be withdrawn. Kamex (カメックス) combines \"kame\" (turtle) with \"max\" (maximum)."
    },
    "10": {
        name: "caterpie",
        description: "Caterpie is a Bug type Pokémon introduced in Generation 1. It is known as the Worm Pokémon. Caterpie (キャタピー) is a shortened, cute pronunciation of the English word \"caterpillar.\""
    },
    "11": {
        name: "metapod",
        description: "Metapod is a Bug type Pokémon introduced in Generation 1. It is known as the Cocoon Pokémon. Trancell (トランセル) combines the English words \"transform\" and \"cell.\""
    },
    "12": {
        name: "butterfree",
        description: "Butterfree is a Bug/Flying type Pokémon introduced in Generation 1. It is known as the Butterfly Pokémon. Butterfree (バタフリー) blends the English words \"butterfly\" and \"free.\""
    },
    "13": {
        name: "weedle",
        description: "Weedle is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Hairy Bug Pokémon. Beedle (ビードル) combines the English words \"bee\" and \"needle.\""
    },
    "14": {
        name: "kakuna",
        description: "Kakuna is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Cocoon Pokémon. Kakuna (コクーン) is a direct transliteration of the English word \"cocoon.\""
    },
    "15": {
        name: "beedrill",
        description: "Beedrill is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Poison Bee Pokémon. Spear (スピアー) is the English word \"spear,\" referencing its large stingers."
    },
    "16": {
        name: "pidgey",
        description: "Pidgey is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Tiny Bird Pokémon. Poppo (ポッポ) comes from \"hatopoppo,\" a Japanese onomatopoeia and children's word for a cooing pigeon."
    },
    "17": {
        name: "pidgeotto",
        description: "Pidgeotto is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Bird Pokémon. Pigeon (ピジョン) is simply the English word \"pigeon.\""
    },
    "18": {
        name: "pidgeot",
        description: "Pidgeot is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Bird Pokémon. Pigeot (ピジョット) combines the English words \"pigeon\" and \"jet.\""
    },
    "19": {
        name: "rattata",
        description: "Rattata is a Normal type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon. Koratta (コラッタ) blends \"ko\" (small/child) with the English word \"rat.\""
    },
    "20": {
        name: "raticate",
        description: "Raticate is a Normal type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon. Ratta (ラッタ) is a shortened, sharper version of the English word \"rat.\""
    },
    "21": {
        name: "spearow",
        description: "Spearow is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Tiny Bird Pokémon. Onisuzume (オニスズメ) combines \"oni\" (demon or ogre) and \"suzume\" (sparrow)."
    },
    "22": {
        name: "fearow",
        description: "Fearow is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Beak Pokémon. Onidrill (オニドリル) combines \"oni\" (demon) and the English word \"drill,\" referring to its long beak."
    },
    "23": {
        name: "ekans",
        description: "Ekans is a Poison type Pokémon introduced in Generation 1. It is known as the Snake Pokémon. Arbo (アーボ) is a reverse reading of \"boa\" (as in boa constrictor)."
    },
    "24": {
        name: "arbok",
        description: "Arbok is a Poison type Pokémon introduced in Generation 1. It is known as the Cobra Pokémon. Arbok (アーボック) is the word \"kobra\" (cobra) spelled backward."
    },
    "25": {
        name: "pikachu",
        description: "Pikachu is an Electric type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon. Pikachu (ピカチュウ) combines \"pikapika\" (the Japanese onomatopoeia for sparkling) and \"chūchū\" (the sound a mouse makes)."
    },
    "26": {
        name: "raichu",
        description: "Raichu is an Electric type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon. Raichu (ライチュウ) combines \"rai\" (thunder) and \"chū\" (the squeak of a mouse)."
    },
    "27": {
        name: "sandshrew",
        description: "Sandshrew is a Ground type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon. Sand (サンド) is the English word \"sand.\""
    },
    "28": {
        name: "sandslash",
        description: "Sandslash is a Ground type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon. Sandpan (サンドパン) combines the English word \"sand\" with \"pangolin,\" the scaly mammal it resembles."
    },
    "29": {
        name: "nidoran-f",
        description: "Nidoran♀ is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon. Nidoran♀ (ニドラン♀) likely comes from \"needle\" or \"ni\" (two, referring to its two evolutionary lines) plus the female symbol."
    },
    "30": {
        name: "nidorina",
        description: "Nidorina is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon. Nidorina (ニドリーナ) adds the feminine suffix \"-ina\" to Nidoran's root."
    },
    "31": {
        name: "nidoqueen",
        description: "Nidoqueen is a Poison/Ground type Pokémon introduced in Generation 1. It is known as the Drill Pokémon. Nidoqueen (ニドクイン) combines the Nidoran root with the English word \"queen.\""
    },
    "32": {
        name: "nidoran-m",
        description: "Nidoran♂ is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon. Nidoran♂ (ニドラン♂) likely comes from \"needle\" or \"ni\" (two, referring to its two evolutionary lines) plus the male symbol."
    },
    "33": {
        name: "nidorino",
        description: "Nidorino is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon. Nidorino (ニドリーノ) adds the masculine suffix \"-ino\" to Nidoran's root."
    },
    "34": {
        name: "nidoking",
        description: "Nidoking is a Poison/Ground type Pokémon introduced in Generation 1. It is known as the Drill Pokémon. Nidoking (ニドキング) combines the Nidoran root with the English word \"king.\""
    },
    "35": {
        name: "clefairy",
        description: "Clefairy is a Fairy type Pokémon introduced in Generation 1. It is known as the Fairy Pokémon. Pippi (ピッピ) comes from \"pixie\" or the chirping sound of a small bird or fairy."
    },
    "36": {
        name: "clefable",
        description: "Clefable is a Fairy type Pokémon introduced in Generation 1. It is known as the Fairy Pokémon. Pixy (ピクシー) is the English word \"pixie.\""
    },
    "37": {
        name: "vulpix",
        description: "Vulpix is a Fire type Pokémon introduced in Generation 1. It is known as the Fox Pokémon. Rokon (ロコン) combines \"roku\" (six, for its six tails) and \"konkon\" (the Japanese onomatopoeia for a fox's bark)."
    },
    "38": {
        name: "ninetales",
        description: "Ninetales is a Fire type Pokémon introduced in Generation 1. It is known as the Fox Pokémon. Kyukon (キュウコン) combines \"kyū\" (nine, for its nine tails) and \"konkon\" (a fox's bark)."
    },
    "39": {
        name: "jigglypuff",
        description: "Jigglypuff is a Normal/Fairy type Pokémon introduced in Generation 1. It is known as the Balloon Pokémon. Purin (プリン) is the Japanese word for \"pudding,\" referencing its round, soft, squishy body."
    },
    "40": {
        name: "wigglytuff",
        description: "Wigglytuff is a Normal/Fairy type Pokémon introduced in Generation 1. It is known as the Balloon Pokémon. Pukurin (プクリン) combines \"pukupuku\" (puffing up) with \"purin\" (pudding)."
    },
    "41": {
        name: "zubat",
        description: "Zubat is a Poison/Flying type Pokémon introduced in Generation 1. It is known as the Bat Pokémon. Zubat (ズバット) combines \"zubatto\" (the sound of a sharp strike or swift flight) with the English word \"bat.\""
    },
    "42": {
        name: "golbat",
        description: "Golbat is a Poison/Flying type Pokémon introduced in Generation 1. It is known as the Bat Pokémon. Golbat (ゴルバット) blends \"ghoul\" or \"gold\" with the English word \"bat.\""
    },
    "43": {
        name: "oddish",
        description: "Oddish is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Weed Pokémon. Nazonokusa (ナゾノクサ) literally translates from Japanese as \"mysterious weed\" or \"riddle grass.\""
    },
    "44": {
        name: "gloom",
        description: "Gloom is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Weed Pokémon. Kusaihana (クサイハナ) literally means \"stinky flower\" in Japanese."
    },
    "45": {
        name: "vileplume",
        description: "Vileplume is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flower Pokémon. Rafflesia (ラフレシア) is named directly after the Rafflesia, the real-world giant corpse flower."
    },
    "46": {
        name: "paras",
        description: "Paras is a Bug/Grass type Pokémon introduced in Generation 1. It is known as the Mushroom Pokémon. Paras (パラス) is a shortened form of the English word \"parasite.\""
    },
    "47": {
        name: "parasect",
        description: "Parasect is a Bug/Grass type Pokémon introduced in Generation 1. It is known as the Mushroom Pokémon. Parasect (パラセクト) combines the English words \"parasite\" and \"insect.\""
    },
    "48": {
        name: "venonat",
        description: "Venonat is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Insect Pokémon. Kongpang (コンパン) combines \"konchū\" (insect) and \"radar\" or \"pang\" (the sound of hitting something)."
    },
    "49": {
        name: "venomoth",
        description: "Venomoth is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Poison Moth Pokémon. Morphon (モルフォン) is named after the Morpho butterfly, with an \"n\" added at the end."
    },
    "50": {
        name: "diglett",
        description: "Diglett has an Alolan Form, introduced in Pokémon Sun/Moon. In Scarlet/Violet a similar-looking Pokémon Wiglett was discovered, however it is a separate species to Diglett. Digda (ディグダ) comes from the English verb \"dig.\""
    },
    "51": {
        name: "dugtrio",
        description: "Dugtrio has an Alolan Form, introduced in Pokémon Sun/Moon. In Scarlet/Violet a similar-looking Pokémon Wugtrio was discovered, however it is a separate species to Dugtrio. Dugtrio (ダグトリオ) combines \"dug\" (past tense of dig) and \"trio\" (group of three)."
    },
    "52": {
        name: "meowth",
        description: "Meowth is a Normal type Pokémon introduced in Generation 1. It is known as the Scratch Cat Pokémon. Nyarth (ニャース) combines \"nyā\" (the Japanese onomatopoeia for a cat's meow) and \"earth.\""
    },
    "53": {
        name: "persian",
        description: "Persian is a Normal type Pokémon introduced in Generation 1. It is known as the Classy Cat Pokémon. Persian (ペルシアン) is named directly after the Persian cat breed."
    },
    "54": {
        name: "psyduck",
        description: "Psyduck is a Water type Pokémon introduced in Generation 1. It is known as the Duck Pokémon. Koduck (コダック) combines \"ko\" (child/small) and the English word \"duck.\""
    },
    "55": {
        name: "golduck",
        description: "Golduck is a Water type Pokémon introduced in Generation 1. It is known as the Duck Pokémon. Golduck (ゴルダック) blends \"gold\" (referring to its psychic powers, often associated with gold in Japan) and \"duck.\""
    },
    "56": {
        name: "mankey",
        description: "Mankey is a Fighting type Pokémon introduced in Generation 1. It is known as the Pig Monkey Pokémon. Mankey (マンキー) combines the English words \"man\" and \"monkey.\""
    },
    "57": {
        name: "primeape",
        description: "Primeape is a Fighting type Pokémon introduced in Generation 1. It is known as the Pig Monkey Pokémon. Okorizaru (オコリザル) combines \"okoru\" (to get angry) and \"saru\" (monkey)."
    },
    "58": {
        name: "growlithe",
        description: "Growlithe is a Fire type Pokémon introduced in Generation 1. It is known as the Puppy Pokémon. Gardie (ガーディ) comes from the English word \"guard\" or \"guardian.\""
    },
    "59": {
        name: "arcanine",
        description: "Arcanine is a Fire type Pokémon introduced in Generation 1. It is known as the Legendary Pokémon. Windie (ウインディ) comes from the English word \"windy,\" referencing its incredible running speed."
    },
    "60": {
        name: "poliwag",
        description: "Poliwag is a Water type Pokémon introduced in Generation 1. It is known as the Tadpole Pokémon. Nyoromo (ニョロモ) combines \"nyoronyoro\" (slithering/wriggling) with \"mo\" (algae/duckweed)."
    },
    "61": {
        name: "poliwhirl",
        description: "Poliwhirl is a Water type Pokémon introduced in Generation 1. It is known as the Tadpole Pokémon. Nyorozo (ニョロゾ) combines \"nyoronyoro\" (wriggling) with the suffix \"-zo\" to sound tougher."
    },
    "62": {
        name: "poliwrath",
        description: "Poliwrath is a Water/Fighting type Pokémon introduced in Generation 1. It is known as the Tadpole Pokémon. Nyorobon (ニョロボン) combines \"nyoronyoro\" (wriggling) with \"bon\" (the sound of a punch or splash)."
    },
    "63": {
        name: "abra",
        description: "Abra is a Psychic type Pokémon introduced in Generation 1. It is known as the Psi Pokémon. Casey (ケーシィ) is named after Edgar Cayce, a famous 20th-century American psychic."
    },
    "64": {
        name: "kadabra",
        description: "Kadabra is a Psychic type Pokémon introduced in Generation 1. It is known as the Psi Pokémon. Yungerer (ユンゲラー) is named after Uri Geller, a famous illusionist known for spoon-bending."
    },
    "65": {
        name: "alakazam",
        description: "Alakazam is a Psychic type Pokémon introduced in Generation 1. It is known as the Psi Pokémon. Foodin (フーディン) is named after Harry Houdini, the legendary escape artist and magician."
    },
    "66": {
        name: "machop",
        description: "Machop is a Fighting type Pokémon introduced in Generation 1. It is known as the Superpower Pokémon. Wanriky (ワンリキー) comes from \"wanryoku\" (brute physical strength)."
    },
    "67": {
        name: "machoke",
        description: "Machoke is a Fighting type Pokémon introduced in Generation 1. It is known as the Superpower Pokémon. Goriky (ゴーリキー) comes from \"gōriki\" (Herculean strength)."
    },
    "68": {
        name: "machamp",
        description: "Machamp is a Fighting type Pokémon introduced in Generation 1. It is known as the Superpower Pokémon. Kairiky (カイリキー) comes from \"kairiki\" (superhuman strength)."
    },
    "69": {
        name: "bellsprout",
        description: "Bellsprout is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flower Pokémon. Madatsubomi (マダツボミ) literally translates to \"still a flower bud\" in Japanese."
    },
    "70": {
        name: "weepinbell",
        description: "Weepinbell is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flycatcher Pokémon. Utsudon (ウツドン) combines \"utsubokazura\" (pitcher plant) and \"don\" (dull or heavy)."
    },
    "71": {
        name: "victreebel",
        description: "Victreebel is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flycatcher Pokémon. Utsubot (ウツボット) combines \"utsubokazura\" (pitcher plant) and the English word \"pot.\""
    },
    "72": {
        name: "tentacool",
        description: "In Generation 9 a similar-looking Pokémon Toedscool was discovered, however it is a separate species to Tentacool. Menokurage (メノクラゲ) combines \"me\" (eye) and \"kurage\" (jellyfish), while sounding like \"menou\" (agate, the red gem on its head)."
    },
    "73": {
        name: "tentacruel",
        description: "In Generation 9 a similar-looking Pokémon Toedscruel was discovered, however it is a separate species to Tentacruel. Dokukurage (ドククラゲ) literally means \"poison jellyfish\" in Japanese."
    },
    "74": {
        name: "geodude",
        description: "Geodude is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Rock Pokémon. Isitsubute (イシツブテ) is the Japanese word for a thrown pebble or stone (\"ishi\" = rock, \"tsubute\" = throwing stone)."
    },
    "75": {
        name: "graveler",
        description: "Graveler is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Rock Pokémon. Golone (ゴローン) comes from \"gorogoro,\" the Japanese onomatopoeia for a heavy rock rolling."
    },
    "76": {
        name: "golem",
        description: "Golem is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Megaton Pokémon. Golonya (ゴローニャ) combines \"gorogoro\" (rolling) with \"nya\" (a playful suffix)."
    },
    "77": {
        name: "ponyta",
        description: "Ponyta is a Fire type Pokémon introduced in Generation 1. It is known as the Fire Horse Pokémon. Ponyta (ポニータ) comes from the English word \"pony\" with a feminine-sounding \"-ta\" ending."
    },
    "78": {
        name: "rapidash",
        description: "Rapidash is a Fire type Pokémon introduced in Generation 1. It is known as the Fire Horse Pokémon. Gallop (ギャロップ) is simply the English word \"gallop.\""
    },
    "79": {
        name: "slowpoke",
        description: "Slowpoke is a Water/Psychic type Pokémon introduced in Generation 1. It is known as the Dopey Pokémon. Yadon (ヤドン) combines \"yado\" (hermit, as in hermit crab) and \"don\" (slow or dull)."
    },
    "80": {
        name: "slowbro",
        description: "Slowbro is a Water/Psychic type Pokémon introduced in Generation 1. It is known as the Hermit Crab Pokémon. Yadoran (ヤドラン) combines \"yadokari\" (hermit crab) and \"ran\" (orchid or chaotic)."
    },
    "81": {
        name: "magnemite",
        description: "Magnemite is an Electric/Steel type Pokémon introduced in Generation 1. It is known as the Magnet Pokémon. Coil (コイル) is the English word \"coil,\" referring to electromagnetic coils."
    },
    "82": {
        name: "magneton",
        description: "Magneton is an Electric/Steel type Pokémon introduced in Generation 1. It is known as the Magnet Pokémon. Rarecoil (レアコイル) combines the English words \"rare\" and \"coil.\""
    },
    "83": {
        name: "farfetchd",
        description: "Farfetch'd is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Wild Duck Pokémon. Kamonegi (カモネギ) comes from the Japanese idiom \"kamo ga negi o shotte kuru\" (\"a duck comes carrying a green onion,\" meaning a gullible target)."
    },
    "84": {
        name: "doduo",
        description: "Doduo is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Twin Bird Pokémon. Dodo (ドードー) is named after the extinct flightless dodo bird."
    },
    "85": {
        name: "dodrio",
        description: "Dodrio is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Triple Bird Pokémon. Dodorio (ドードリオ) combines \"dodo\" and \"trio\" (three)."
    },
    "86": {
        name: "seel",
        description: "Seel is a Water type Pokémon introduced in Generation 1. It is known as the Sea Lion Pokémon. Pawou (パウワウ) comes from \"pau,\" the barking sound of a seal."
    },
    "87": {
        name: "dewgong",
        description: "Dewgong is a Water/Ice type Pokémon introduced in Generation 1. It is known as the Sea Lion Pokémon. Jugon (ジュゴン) is the Japanese pronunciation of \"dugong,\" a marine mammal related to the manatee."
    },
    "88": {
        name: "grimer",
        description: "Grimer is a Poison type Pokémon introduced in Generation 1. It is known as the Sludge Pokémon. Betbeter (ベトベター) comes from \"betobeto,\" the Japanese word for sticky or slimy."
    },
    "89": {
        name: "muk",
        description: "Muk is a Poison type Pokémon introduced in Generation 1. It is known as the Sludge Pokémon. Betbeton (ベトベトン) intensifies \"betobeto\" (sticky) with a heavier \"-ton\" ending."
    },
    "90": {
        name: "shellder",
        description: "Shellder is a Water type Pokémon introduced in Generation 1. It is known as the Bivalve Pokémon. Shellder (シェルダー) comes from the English word \"shell.\""
    },
    "91": {
        name: "cloyster",
        description: "Cloyster is a Water/Ice type Pokémon introduced in Generation 1. It is known as the Bivalve Pokémon. Parshen (パルシェン) combines \"pearl\" and \"shell.\""
    },
    "92": {
        name: "gastly",
        description: "Gastly is a Ghost/Poison type Pokémon introduced in Generation 1. It is known as the Gas Pokémon. Ghos (ゴース) comes from the English words \"ghost\" and \"gas.\""
    },
    "93": {
        name: "haunter",
        description: "Haunter is a Ghost/Poison type Pokémon introduced in Generation 1. It is known as the Gas Pokémon. Ghost (ゴースト) is simply the English word \"ghost.\""
    },
    "94": {
        name: "gengar",
        description: "Gengar is a Ghost/Poison type Pokémon introduced in Generation 1. It is known as the Shadow Pokémon. Gangar (ゲンガー) is a shortened form of \"doppelgänger,\" a ghostly double of a living person."
    },
    "95": {
        name: "onix",
        description: "Onix is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Rock Snake Pokémon. Iwark (イワーク) combines \"iwa\" (rock or boulder) and \"snake.\""
    },
    "96": {
        name: "drowzee",
        description: "Drowzee is a Psychic type Pokémon introduced in Generation 1. It is known as the Hypnosis Pokémon. Sleepe (スリープ) comes from the English word \"sleep.\""
    },
    "97": {
        name: "hypno",
        description: "Hypno is a Psychic type Pokémon introduced in Generation 1. It is known as the Hypnosis Pokémon. Sleeper (スリーパー) is the English word \"sleeper.\""
    },
    "98": {
        name: "krabby",
        description: "Krabby is a Water type Pokémon introduced in Generation 1. It is known as the River Crab Pokémon. Crab (クラブ) is simply the English word \"crab.\""
    },
    "99": {
        name: "kingler",
        description: "Kingler is a Water type Pokémon introduced in Generation 1. It is known as the Pincer Pokémon. Kingler (キングラー) combines the English words \"king\" and \"fiddler\" (as in fiddler crab)."
    },
    "100": {
        name: "voltorb",
        description: "Voltorb is an Electric type Pokémon introduced in Generation 1. It is known as the Ball Pokémon. Biriridama (ビリリダマ) combines \"biribiri\" (the sound of an electric shock) and \"tama\" (ball or sphere)."
    },
    "101": {
        name: "electrode",
        description: "Electrode is an Electric type Pokémon introduced in Generation 1. It is known as the Ball Pokémon. Marumine (マルマイン) combines \"marui\" (round) and the English word \"mine\" (explosive)."
    },
    "102": {
        name: "exeggcute",
        description: "Exeggcute is a Grass/Psychic type Pokémon introduced in Generation 1. It is known as the Egg Pokémon. Tamatama (タマタマ) is a pun on \"tamago\" (egg) and \"tamatama\" (by chance or balls/spheres)."
    },
    "103": {
        name: "exeggutor",
        description: "Exeggutor is a Grass/Psychic type Pokémon introduced in Generation 1. It is known as the Coconut Pokémon. Nassy (ナッシー) comes from \"yashi\" (palm tree) and \"nashi\" (pear)."
    },
    "104": {
        name: "cubone",
        description: "Cubone is a Ground type Pokémon introduced in Generation 1. It is known as the Lonely Pokémon. Karakara (カラカラ) is the Japanese onomatopoeia for dry bones rattling together."
    },
    "105": {
        name: "marowak",
        description: "Marowak is a Ground type Pokémon introduced in Generation 1. It is known as the Bone Keeper Pokémon. Garagara (ガラガラ) is a heavier, louder version of \"karakara\" (rattling bones)."
    },
    "106": {
        name: "hitmonlee",
        description: "Hitmonlee is a Fighting type Pokémon introduced in Generation 1. It is known as the Kicking Pokémon. Sawamular (サワムラー) is named after Tadashi Sawamura, a famous Japanese kickboxer."
    },
    "107": {
        name: "hitmonchan",
        description: "Hitmonchan is a Fighting type Pokémon introduced in Generation 1. It is known as the Punching Pokémon. Ebiwalar (エビワラー) is named after Hiroyuki Ebihara, a former Japanese world champion boxer."
    },
    "108": {
        name: "lickitung",
        description: "Lickitung is a Normal type Pokémon introduced in Generation 1. It is known as the Licking Pokémon. Beroringa (ベロリンガ) comes from \"bero\" (slang for tongue) and \"berori\" (the sound of licking)."
    },
    "109": {
        name: "koffing",
        description: "Koffing is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Gas Pokémon. Dogars (ドガース) combines \"doku\" (poison) and the English word \"gas.\""
    },
    "110": {
        name: "weezing",
        description: "Weezing is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Gas Pokémon. Matadogas (マタドガス) combines \"mata\" (again) with \"Dogars\" (Koffing's name), meaning \"poison gas again.\""
    },
    "111": {
        name: "rhyhorn",
        description: "Rhyhorn is a Ground/Rock type Pokémon introduced in Generation 1. It is known as the Spikes Pokémon. Sihorn (サイホーン) combines \"sai\" (rhi- from rhinoceros) and the English word \"horn.\""
    },
    "112": {
        name: "rhydon",
        description: "Rhydon is a Ground/Rock type Pokémon introduced in Generation 1. It is known as the Drill Pokémon. Sidon (サイドン) combines \"sai\" (rhi- from rhinoceros) and \"-don\" (a common dinosaur suffix)."
    },
    "113": {
        name: "chansey",
        description: "Chansey is a Normal type Pokémon introduced in Generation 1. It is known as the Egg Pokémon. Rakkii (ラッキー) is the Japanese pronunciation for the English word \"lucky.\""
    },
    "114": {
        name: "tangela",
        description: "Tangela is a Grass type Pokémon introduced in Generation 1. It is known as the Vine Pokémon. Monjara (モンジャラ) comes from \"mojamoja\" (shaggy or tangled)."
    },
    "115": {
        name: "kangaskhan",
        description: "Kangaskhan is a Normal type Pokémon introduced in Generation 1. It is known as the Parent Pokémon. Garura (ガルーラ) comes from the English word \"kangaroo\" and \"ruler.\""
    },
    "116": {
        name: "horsea",
        description: "Horsea is a Water type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon. Tattu (タッツー) comes from \"tatsu-no-otoshigo,\" the Japanese word for seahorse (literally \"dragon's illegitimate child\")."
    },
    "117": {
        name: "seadra",
        description: "Seadra is a Water type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon. Seadra (シードラ) combines the English words \"sea\" and \"dragon.\""
    },
    "118": {
        name: "goldeen",
        description: "Goldeen is a Water type Pokémon introduced in Generation 1. It is known as the Goldfish Pokémon. Tosakinto (トサキント) combines \"tosaka\" (cockscomb) and \"kingyo\" (goldfish)."
    },
    "119": {
        name: "seaking",
        description: "Seaking is a Water type Pokémon introduced in Generation 1. It is known as the Goldfish Pokémon. Azumao (アズマオウ) combines \"azuma-nishiki\" (a breed of goldfish) and \"ō\" (king)."
    },
    "120": {
        name: "staryu",
        description: "Staryu is a Water type Pokémon introduced in Generation 1. It is known as the Star Shape Pokémon. Hitodeman (ヒトデマン) combines \"hitode\" (starfish) and the English word \"man.\""
    },
    "121": {
        name: "starmie",
        description: "Starmie is a Water/Psychic type Pokémon introduced in Generation 1. It is known as the Mysterious Pokémon. Starmie (スターミー) combines the English words \"star\" and \"me\" (or \"gem\" / \"ruby\")."
    },
    "122": {
        name: "mr-mime",
        description: "Mr. Mime is a Psychic/Fairy type Pokémon introduced in Generation 1. It is known as the Barrier Pokémon. Barrierd (バリヤード) comes from the English word \"barrier,\" referring to its invisible walls."
    },
    "123": {
        name: "scyther",
        description: "Scyther is a green, insectoid Pokémon. It has large, blade-like forearms, a pair of wings on its back, and it stands on two clawed feet. Its head is topped with a pointed crest. Scyther's design is primarily inspired by a praying mantis. Strike (ストライク) is the English word \"strike.\""
    },
    "124": {
        name: "jynx",
        description: "Jynx is an Ice/Psychic type Pokémon introduced in Generation 1. It is known as the Human Shape Pokémon. Rougela (ルージュラ) comes from the French word \"rouge\" (red, referring to lipstick)."
    },
    "125": {
        name: "electabuzz",
        description: "Electabuzz is an Electric type Pokémon introduced in Generation 1. It is known as the Electric Pokémon. Eleboo (エレブー) combines \"ereki\" (electricity) and \"bū\" (the buzzing sound of electricity)."
    },
    "126": {
        name: "magmar",
        description: "Magmar is a Fire type Pokémon introduced in Generation 1. It is known as the Spitfire Pokémon. Boober (ブーバー) comes from \"bū\" (the sound of fire roaring or boiling) and \"burn.\""
    },
    "127": {
        name: "pinsir",
        description: "Pinsir is a Bug type Pokémon introduced in Generation 1. It is known as the Stag Beetle Pokémon. Kailios (カイロス) comes from the Greek word \"kallos\" (beauty) or \"kairo\" (to cut)."
    },
    "128": {
        name: "tauros",
        description: "Tauros is a Normal type Pokémon introduced in Generation 1. It is known as the Wild Bull Pokémon. Kentauros (ケンタロス) comes from the Greek word \"kéntauros\" (centaur), referencing wild mythological beasts and the constellation."
    },
    "129": {
        name: "magikarp",
        description: "Magikarp is a small, fish-like Pokémon. It is primarily reddish orange in color, but has yellow fins and whiskers. Magikarp is based on a carp, but it also embodies a popular motif in Chinese mythology: according to legend, a carp that leaps over the Dragon Gate will transform into a dragon. Koiking (コイキング) combines \"koi\" (carp) and the English word \"king.\""
    },
    "130": {
        name: "gyarados",
        description: "Gyarados is a serpentine, dragon-like Pokémon. It's mostly blue, and has a long body and gaping mouth full of sharp teeth. It also has a three-pointed, dark blue crest on its head and four white, dorsal fins. It is infamous for its volatile temper, often linked with tales of destruction. Gyarados (ギャラドス) combines \"gyakusatsu\" (slaughter) or \"gyā\" (a scream) with \"dosu\" (a Japanese slang word for a dagger or thrust)."
    },
    "131": {
        name: "lapras",
        description: "Lapras is a Water/Ice type Pokémon introduced in Generation 1. It is known as the Transport Pokémon. Laplace (ラプラス) is named after Pierre-Simon Laplace, a French mathematician who studied tides and waves."
    },
    "132": {
        name: "ditto",
        description: "Ditto is a Normal type Pokémon introduced in Generation 1. It is known as the Transform Pokémon. Metamon (メタモン) combines \"metamorphose\" (to transform) and \"monster.\""
    },
    "133": {
        name: "eevee",
        description: "Eevee is a Normal type Pokémon introduced in Generation 1. It is known as the Evolution Pokémon. Eievui (イーブイ) is pronounced like the letters \"E-V,\" the first two letters of the English word \"evolution.\""
    },
    "134": {
        name: "vaporeon",
        description: "Vaporeon is a Water type Pokémon introduced in Generation 1. It is known as the Bubble Jet Pokémon. Showers (シャワーズ) is the English word \"showers,\" referring to rain or water."
    },
    "135": {
        name: "jolteon",
        description: "Jolteon is an Electric type Pokémon introduced in Generation 1. It is known as the Lightning Pokémon. Thunders (サンダース) is the English word \"thunders.\""
    },
    "136": {
        name: "flareon",
        description: "Flareon is a Fire type Pokémon introduced in Generation 1. It is known as the Flame Pokémon. Booster (ブースター) comes from the English word \"boost,\" referring to boosting a fire's heat."
    },
    "137": {
        name: "porygon",
        description: "Porygon is a Normal type Pokémon introduced in Generation 1. It is known as the Virtual Pokémon. Porygon (ポリゴン) is the Japanese pronunciation of \"polygon,\" a 3D computer graphics shape."
    },
    "138": {
        name: "omanyte",
        description: "Omanyte is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Spiral Pokémon. Omnite (オムナイト) comes from \"ammonite,\" the extinct spiral-shelled sea creature."
    },
    "139": {
        name: "omastar",
        description: "Omastar is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Spiral Pokémon. Omstar (オムスター) combines \"ammonite\" and the English word \"star.\""
    },
    "140": {
        name: "kabuto",
        description: "Kabuto is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Shellfish Pokémon. Kabuto (カブト) is the Japanese word for a samurai helmet, as well as the Japanese name for a horseshoe crab (\"kabutogani\")."
    },
    "141": {
        name: "kabutops",
        description: "Kabutops is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Shellfish Pokémon. Kabutops (カブトプス) combines \"kabuto\" (helmet/horseshoe crab) with \"-ops\" (a suffix often used for prehistoric creatures like Triceratops)."
    },
    "142": {
        name: "aerodactyl",
        description: "Aerodactyl is a Rock/Flying type Pokémon introduced in Generation 1. It is known as the Fossil Pokémon. Ptera (プテラ) is a shortened form of \"pteranodon\" or \"pterodactyl.\""
    },
    "143": {
        name: "snorlax",
        description: "Snorlax is a Normal type Pokémon introduced in Generation 1. It is known as the Sleeping Pokémon. Kabigon (カビゴン) comes from \"kabi\" (mold, referencing its ability to eat moldy food) and was inspired by a Game Freak developer nicknamed \"Kabi.\""
    },
    "144": {
        name: "articuno",
        description: "Articuno is an Ice/Flying type Pokémon introduced in Generation 1. It is known as the Freeze Pokémon. Freezer (フリーザー) is the English word \"freezer.\""
    },
    "145": {
        name: "zapdos",
        description: "Zapdos is an Electric/Flying type Pokémon introduced in Generation 1. It is known as the Electric Pokémon. Thunder (サンダー) is the English word \"thunder.\""
    },
    "146": {
        name: "moltres",
        description: "Moltres is a Fire/Flying type Pokémon introduced in Generation 1. It is known as the Flame Pokémon. Fire (ファイヤー) is the English word \"fire.\""
    },
    "147": {
        name: "dratini",
        description: "Dratini is a Dragon type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon. Miniryu (ミニリュウ) combines the English word \"mini\" and \"ryū\" (dragon)."
    },
    "148": {
        name: "dragonair",
        description: "Dragonair is a Dragon type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon. Hakuryu (ハクリュー) means \"white dragon\" in Japanese (\"haku\" = white, \"ryū\" = dragon)."
    },
    "149": {
        name: "dragonite",
        description: "Dragonite is a Dragon/Flying type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon. Kairyu (カイリュー) means \"sea dragon\" or \"gentle dragon\" in Japanese."
    },
    "150": {
        name: "mewtwo",
        description: "Mewtwo is a Psychic type Pokémon introduced in Generation 1. It is known as the Genetic Pokémon. Mewtwo (ミュウツー) combines \"Mew\" and \"two,\" indicating it is a clone of Mew."
    },
    "151": {
        name: "mew",
        description: "Mew is a Psychic type Pokémon introduced in Generation 1. It is known as the New Species Pokémon. Mew (ミュウ) comes from \"mutant\" or the soft \"mew\" sound a kitten makes."
    }
};

function checkPokemon(pokemonId) {
    const pokemon = mapping[pokemonId];

    if (!pokemon) {
        console.error("Pokémon not found in dictionary:", pokemonId);
        return;
    }

    document.getElementById("pokemonInfo").textContent =
        pokemon.name;

    document.getElementById("pokemonCardName").textContent =
        pokemon.name;

    document.getElementById("pokemonDescription").textContent =
        pokemon.description || "No description available.";
}