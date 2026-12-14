const mapping = {
    "1": {
        name: "bulbasaur",
        description: "Bulbasaur is a small, mainly turquoise amphibian Pokémon with red eyes and a green bulb on its back. It is based on a frog/toad, with the bulb resembling a plant bulb that grows into a flower as it evolves."
    },
    "2": {
        name: "ivysaur",
        description: "Ivysaur is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Seed Pokémon."
    },
    "3": {
        name: "venusaur",
        description: "Venusaur is a large, quadrupedal Pokémon with a turquoise body. It has small red eyes and several large ferns on its back and head. The plant bulb that was on the back of its previous evolutions, Bulbasaur and Ivysaur, has now bloomed into a large flower with large pink petals and a yellow center. The female has a seed in the center."
    },
    "4": {
        name: "charmander",
        description: "Charmander is a bipedal, reptilian Pokémon. Most of its body is colored orange, while its underbelly is light yellow and it has blue eyes. It has a flame at the end of its tail, which is said to signify its health."
    },
    "5": {
        name: "charmeleon",
        description: "Charmeleon is a Fire type Pokémon introduced in Generation 1. It is known as the Flame Pokémon."
    },
    "6": {
        name: "charizard",
        description: "Charizard is a large dragon-like Pokémon, mainly orange in color. It has two large wings, the underside of which are turquoise. Like Charmander and Charmeleon, it has a flame at the end of its tail."
    },
    "7": {
        name: "squirtle",
        description: "Squirtle is a bipedal, reptilian Pokémon. It has a blue body with purple eyes, a light brown belly, and a tough red-brown shell on its back. It has a long tail that curls into a spiral."
    },
    "9": {
        name: "blastoise",
        description: "Blastoise is a large, bipedal, reptilian Pokémon. It has a blue body with small purple eyes, a light brown belly, and a stubby tail. It has a large brown shell with two powerful water cannons on either side, which can be withdrawn."
    },
    "10": {
        name: "caterpie",
        description: "Caterpie is a Bug type Pokémon introduced in Generation 1. It is known as the Worm Pokémon."
    },
    "11": {
        name: "metapod",
        description: "Metapod is a Bug type Pokémon introduced in Generation 1. It is known as the Cocoon Pokémon."
    },
    "12": {
        name: "butterfree",
        description: "Butterfree is a Bug/Flying type Pokémon introduced in Generation 1. It is known as the Butterfly Pokémon."
    },
    "13": {
        name: "weedle",
        description: "Weedle is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Hairy Bug Pokémon."
    },
    "14": {
        name: "kakuna",
        description: "Kakuna is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Cocoon Pokémon."
    },
    "15": {
        name: "beedrill",
        description: "Beedrill is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Poison Bee Pokémon."
    },
    "16": {
        name: "pidgey",
        description: "Pidgey is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Tiny Bird Pokémon."
    },
    "17": {
        name: "pidgeotto",
        description: "Pidgeotto is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Bird Pokémon."
    },
    "18": {
        name: "pidgeot",
        description: "Pidgeot is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Bird Pokémon."
    },
    "20": {
        name: "raticate",
        description: "Raticate is a Normal type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon."
    },
    "21": {
        name: "spearow",
        description: "Spearow is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Tiny Bird Pokémon."
    },
    "22": {
        name: "fearow",
        description: "Fearow is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Beak Pokémon."
    },
    "23": {
        name: "ekans",
        description: "Ekans is a Poison type Pokémon introduced in Generation 1. It is known as the Snake Pokémon."
    },
    "24": {
        name: "arbok",
        description: "Arbok is a Poison type Pokémon introduced in Generation 1. It is known as the Cobra Pokémon."
    },
    "25": {
        name: "pikachu",
        description: "Pikachu is an Electric type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon."
    },
    "26": {
        name: "raichu",
        description: "Raichu is an Electric type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon."
    },
    "27": {
        name: "sandshrew",
        description: "Sandshrew is a Ground type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon."
    },
    "28": {
        name: "sandslash",
        description: "Sandslash is a Ground type Pokémon introduced in Generation 1. It is known as the Mouse Pokémon."
    },
    "29": {
        name: "nidoran-f",
        description: "Nidoran♀ is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon."
    },
    "30": {
        name: "nidorina",
        description: "Nidorina is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon."
    },
    "31": {
        name: "nidoqueen",
        description: "Nidoqueen is a Poison/Ground type Pokémon introduced in Generation 1. It is known as the Drill Pokémon."
    },
    "33": {
        name: "nidorino",
        description: "Nidorino is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Pin Pokémon."
    },
    "34": {
        name: "nidoking",
        description: "Nidoking is a Poison/Ground type Pokémon introduced in Generation 1. It is known as the Drill Pokémon."
    },
    "35": {
        name: "clefairy",
        description: "Clefairy is a Fairy type Pokémon introduced in Generation 1. It is known as the Fairy Pokémon."
    },
    "36": {
        name: "clefable",
        description: "Clefable is a Fairy type Pokémon introduced in Generation 1. It is known as the Fairy Pokémon."
    },
    "37": {
        name: "vulpix",
        description: "Vulpix is a Fire type Pokémon introduced in Generation 1. It is known as the Fox Pokémon."
    },
    "38": {
        name: "ninetales",
        description: "Ninetales is a Fire type Pokémon introduced in Generation 1. It is known as the Fox Pokémon."
    },
    "40": {
        name: "wigglytuff",
        description: "Wigglytuff is a Normal/Fairy type Pokémon introduced in Generation 1. It is known as the Balloon Pokémon."
    },
    "42": {
        name: "golbat",
        description: "Golbat is a Poison/Flying type Pokémon introduced in Generation 1. It is known as the Bat Pokémon."
    },
    "43": {
        name: "oddish",
        description: "Oddish is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Weed Pokémon."
    },
    "44": {
        name: "gloom",
        description: "Gloom is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Weed Pokémon."
    },
    "46": {
        name: "paras",
        description: "Paras is a Bug/Grass type Pokémon introduced in Generation 1. It is known as the Mushroom Pokémon."
    },
    "47": {
        name: "parasect",
        description: "Parasect is a Bug/Grass type Pokémon introduced in Generation 1. It is known as the Mushroom Pokémon."
    },
    "48": {
        name: "venonat",
        description: "Venonat is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Insect Pokémon."
    },
    "49": {
        name: "venomoth",
        description: "Venomoth is a Bug/Poison type Pokémon introduced in Generation 1. It is known as the Poison Moth Pokémon."
    },
    "50": {
        name: "diglett",
        description: "Diglett has an Alolan Form, introduced in Pokémon Sun/Moon. In Scarlet/Violet a similar-looking Pokémon Wiglett was discovered, however it is a separate species to Diglett."
    },
    "51": {
        name: "dugtrio",
        description: "Dugtrio has an Alolan Form, introduced in Pokémon Sun/Moon. In Scarlet/Violet a similar-looking Pokémon Wugtrio was discovered, however it is a separate species to Dugtrio."
    },
    "52": {
        name: "meowth",
        description: "Meowth is a Normal type Pokémon introduced in Generation 1. It is known as the Scratch Cat Pokémon."
    },
    "53": {
        name: "persian",
        description: "Persian is a Normal type Pokémon introduced in Generation 1. It is known as the Classy Cat Pokémon."
    },
    "54": {
        name: "psyduck",
        description: "Psyduck is a Water type Pokémon introduced in Generation 1. It is known as the Duck Pokémon."
    },
    "55": {
        name: "golduck",
        description: "Golduck is a Water type Pokémon introduced in Generation 1. It is known as the Duck Pokémon."
    },
    "57": {
        name: "primeape",
        description: "Primeape is a Fighting type Pokémon introduced in Generation 1. It is known as the Pig Monkey Pokémon."
    },
    "58": {
        name: "growlithe",
        description: "Growlithe is a Fire type Pokémon introduced in Generation 1. It is known as the Puppy Pokémon."
    },
    "59": {
        name: "arcanine",
        description: "Arcanine is a Fire type Pokémon introduced in Generation 1. It is known as the Legendary Pokémon."
    },
    "60": {
        name: "poliwag",
        description: "Poliwag is a Water type Pokémon introduced in Generation 1. It is known as the Tadpole Pokémon."
    },
    "61": {
        name: "poliwhirl",
        description: "Poliwhirl is a Water type Pokémon introduced in Generation 1. It is known as the Tadpole Pokémon."
    },
    "62": {
        name: "poliwrath",
    description: "Poliwrath is a Water/Fighting type Pokémon introduced in Generation 1. It is known as the Tadpole Pokémon."
    },
    "63": {
    name: "abra",
    description: "Abra is a Psychic type Pokémon introduced in Generation 1. It is known as the Psi Pokémon."
    },
    "64": {
    name: "kadabra",
    description: "Kadabra is a Psychic type Pokémon introduced in Generation 1. It is known as the Psi Pokémon."
    },
    "65": {
    name: "alakazam",
    description: "Alakazam is a Psychic type Pokémon introduced in Generation 1. It is known as the Psi Pokémon."
    },
    "66": {
    name: "machop",
    description: "Machop is a Fighting type Pokémon introduced in Generation 1. It is known as the Superpower Pokémon."
    },
    "67": {
    name: "machoke",
    description: "Machoke is a Fighting type Pokémon introduced in Generation 1. It is known as the Superpower Pokémon."
    },
    "68": {
    name: "machamp",
    description: "Machamp is a Fighting type Pokémon introduced in Generation 1. It is known as the Superpower Pokémon."
    },
    "69": {
    name: "bellsprout",
    description: "Bellsprout is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flower Pokémon."
    },
    "70": {
    name: "weepinbell",
    description: "Weepinbell is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flycatcher Pokémon."
    },
    "71": {
    name: "victreebel",
    description: "Victreebel is a Grass/Poison type Pokémon introduced in Generation 1. It is known as the Flycatcher Pokémon."
    },
    "72": {
    name: "tentacool",
    description: "In Generation 9 a similar-looking Pokémon Toedscool was discovered, however it is a separate species to Tentacool."
    },
    "73": {
    name: "tentacruel",
    description: "In Generation 9 a similar-looking Pokémon Toedscruel was discovered, however it is a separate species to Tentacruel."
    },
    "74": {
    name: "geodude",
    description: "Geodude is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Rock Pokémon."
    },
    "75": {
    name: "graveler",
    description: "Graveler is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Rock Pokémon."
    },
    "76": {
    name: "golem",
    description: "Golem is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Megaton Pokémon."
    },
    "77": {
    name: "ponyta",
    description: "Ponyta is a Fire type Pokémon introduced in Generation 1. It is known as the Fire Horse Pokémon."
    },
    "78": {
    name: "rapidash",
    description: "Rapidash is a Fire type Pokémon introduced in Generation 1. It is known as the Fire Horse Pokémon."
    },
    "79": {
    name: "slowpoke",
    description: "Slowpoke is a Water/Psychic type Pokémon introduced in Generation 1. It is known as the Dopey Pokémon."
    },
    "81": {
    name: "magnemite",
    description: "Magnemite is an Electric/Steel type Pokémon introduced in Generation 1. It is known as the Magnet Pokémon."
    },
    "82": {
    name: "magneton",
    description: "Magneton is an Electric/Steel type Pokémon introduced in Generation 1. It is known as the Magnet Pokémon."
    },
    "84": {
    name: "doduo",
    description: "Doduo is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Twin Bird Pokémon."
    },
    "85": {
    name: "dodrio",
    description: "Dodrio is a Normal/Flying type Pokémon introduced in Generation 1. It is known as the Triple Bird Pokémon."
    },
    "86": {
    name: "seel",
    description: "Seel is a Water type Pokémon introduced in Generation 1. It is known as the Sea Lion Pokémon."
    },
    "87": {
    name: "dewgong",
    description: "Dewgong is a Water/Ice type Pokémon introduced in Generation 1. It is known as the Sea Lion Pokémon."
    },
    "88": {
    name: "grimer",
    description: "Grimer is a Poison type Pokémon introduced in Generation 1. It is known as the Sludge Pokémon."
    },
    "89": {
    name: "muk",
    description: "Muk is a Poison type Pokémon introduced in Generation 1. It is known as the Sludge Pokémon."
    },
    "90": {
    name: "shellder",
    description: "Shellder is a Water type Pokémon introduced in Generation 1. It is known as the Bivalve Pokémon."
    },
    "91": {
    name: "cloyster",
    description: "Cloyster is a Water/Ice type Pokémon introduced in Generation 1. It is known as the Bivalve Pokémon."
    },
    "92": {
    name: "gastly",
    description: "Gastly is a Ghost/Poison type Pokémon introduced in Generation 1. It is known as the Gas Pokémon."
    },
    "93": {
    name: "haunter",
    description: "Haunter is a Ghost/Poison type Pokémon introduced in Generation 1. It is known as the Gas Pokémon."
    },
    "94": {
    name: "gengar",
    description: "Gengar is a Ghost/Poison type Pokémon introduced in Generation 1. It is known as the Shadow Pokémon."
    },
    "95": {
    name: "onix",
    description: "Onix is a Rock/Ground type Pokémon introduced in Generation 1. It is known as the Rock Snake Pokémon."
    },
    "96": {
    name: "drowzee",
    description: "Drowzee is a Psychic type Pokémon introduced in Generation 1. It is known as the Hypnosis Pokémon."
    },
    "97": {
    name: "hypno",
    description: "Hypno is a Psychic type Pokémon introduced in Generation 1. It is known as the Hypnosis Pokémon."
    },
    "98": {
    name: "krabby",
    description: "Krabby is a Water type Pokémon introduced in Generation 1. It is known as the River Crab Pokémon."
    },
    "100": {
    name: "voltorb",
    description: "Voltorb is an Electric type Pokémon introduced in Generation 1. It is known as the Ball Pokémon."
    },
    "101": {
    name: "electrode",
    description: "Electrode is an Electric type Pokémon introduced in Generation 1. It is known as the Ball Pokémon."
    },
    "103": {
    name: "exeggutor",
    description: "Exeggutor is a Grass/Psychic type Pokémon introduced in Generation 1. It is known as the Coconut Pokémon."
    },
    "104": {
    name: "cubone",
    description: "Cubone is a Ground type Pokémon introduced in Generation 1. It is known as the Lonely Pokémon."
    },
    "105": {
    name: "marowak",
    description: "Marowak is a Ground type Pokémon introduced in Generation 1. It is known as the Bone Keeper Pokémon."
    },
    "106": {
    name: "hitmonlee",
    description: "Hitmonlee is a Fighting type Pokémon introduced in Generation 1. It is known as the Kicking Pokémon."
    },
    "107": {
    name: "hitmonchan",
    description: "Hitmonchan is a Fighting type Pokémon introduced in Generation 1. It is known as the Punching Pokémon."
    },
    "108": {
    name: "lickitung",
    description: "Lickitung is a Normal type Pokémon introduced in Generation 1. It is known as the Licking Pokémon."
    },
    "109": {
    name: "koffing",
    description: "Koffing is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Gas Pokémon."
    },
    "110": {
    name: "weezing",
    description: "Weezing is a Poison type Pokémon introduced in Generation 1. It is known as the Poison Gas Pokémon."
    },
    "111": {
    name: "rhyhorn",
    description: "Rhyhorn is a Ground/Rock type Pokémon introduced in Generation 1. It is known as the Spikes Pokémon."
    },
    "112": {
    name: "rhydon",
    description: "Rhydon is a Ground/Rock type Pokémon introduced in Generation 1. It is known as the Drill Pokémon."
    },
    "113": {
    name: "chansey",
    description: "Chansey is a Normal type Pokémon introduced in Generation 1. It is known as the Egg Pokémon."
    },
    "114": {
    name: "tangela",
    description: "Tangela is a Grass type Pokémon introduced in Generation 1. It is known as the Vine Pokémon."
    },
    "115": {
    name: "kangaskhan",
    description: "Kangaskhan is a Normal type Pokémon introduced in Generation 1. It is known as the Parent Pokémon."
    },
    "116": {
    name: "horsea",
    description: "Horsea is a Water type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon."
    },
    "117": {
    name: "seadra",
    description: "Seadra is a Water type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon."
    },
    "118": {
    name: "goldeen",
    description: "Goldeen is a Water type Pokémon introduced in Generation 1. It is known as the Goldfish Pokémon."
    },
    "119": {
    name: "seaking",
    description: "Seaking is a Water type Pokémon introduced in Generation 1. It is known as the Goldfish Pokémon."
    },
    "120": {
    name: "staryu",
    description: "Staryu is a Water type Pokémon introduced in Generation 1. It is known as the Star Shape Pokémon."
    },
    "121": {
    name: "starmie",
    description: "Starmie is a Water/Psychic type Pokémon introduced in Generation 1. It is known as the Mysterious Pokémon."
    },
    "123": {
    name: "scyther",
    description: "Scyther is a green, insectoid Pokémon. It has large, blade-like forearms, a pair of wings on its back, and it stands on two clawed feet. Its head is topped with a pointed crest. Scyther's design is primarily inspired by a praying mantis."
    },
    "124": {
    name: "jynx",
    description: "Jynx is an Ice/Psychic type Pokémon introduced in Generation 1. It is known as the Human Shape Pokémon."
    },
    "125": {
    name: "electabuzz",
    description: "Electabuzz is an Electric type Pokémon introduced in Generation 1. It is known as the Electric Pokémon."
    },
    "126": {
    name: "magmar",
    description: "Magmar is a Fire type Pokémon introduced in Generation 1. It is known as the Spitfire Pokémon."
    },
    "128": {
    name: "tauros",
    description: "Tauros is a Normal type Pokémon introduced in Generation 1. It is known as the Wild Bull Pokémon."
    },
    "129": {
    name: "magikarp",
    description: "Magikarp is a small, fish-like Pokémon. It is primarily reddish orange in color, but has yellow fins and whiskers. Magikarp is based on a carp, but it also embodies a popular motif in Chinese mythology: according to legend, a carp that leaps over the Dragon Gate will transform into a dragon."
    },
    "130": {
    name: "gyarados",
    description: "Gyarados is a serpentine, dragon-like Pokémon. It's mostly blue, and has a long body and gaping mouth full of sharp teeth. It also has a three-pointed, dark blue crest on its head and four white, dorsal fins. It is infamous for its volatile temper, often linked with tales of destruction."
    },
    "131": {
    name: "lapras",
    description: "Lapras is a Water/Ice type Pokémon introduced in Generation 1. It is known as the Transport Pokémon."
    },
    "132": {
    name: "ditto",
    description: "Ditto is a Normal type Pokémon introduced in Generation 1. It is known as the Transform Pokémon."
    },
    "133": {
    name: "eevee",
    description: "Eevee is a Normal type Pokémon introduced in Generation 1. It is known as the Evolution Pokémon."
    },
    "134": {
    name: "vaporeon",
    description: "Vaporeon is a Water type Pokémon introduced in Generation 1. It is known as the Bubble Jet Pokémon."
    },
    "135": {
    name: "jolteon",
    description: "Jolteon is an Electric type Pokémon introduced in Generation 1. It is known as the Lightning Pokémon."
    },
    "136": {
    name: "flareon",
    description: "Flareon is a Fire type Pokémon introduced in Generation 1. It is known as the Flame Pokémon."
    },
    "137": {
    name: "porygon",
    description: "Porygon is a Normal type Pokémon introduced in Generation 1. It is known as the Virtual Pokémon."
    },
    "139": {
    name: "omastar",
    description: "Omastar is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Spiral Pokémon."
    },
    "140": {
    name: "kabuto",
    description: "Kabuto is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Shellfish Pokémon."
    },
    "141": {
    name: "kabutops",
    description: "Kabutops is a Rock/Water type Pokémon introduced in Generation 1. It is known as the Shellfish Pokémon."
    },
    "142": {
    name: "aerodactyl",
    description: "Aerodactyl is a Rock/Flying type Pokémon introduced in Generation 1. It is known as the Fossil Pokémon."
    },
    "143": {
    name: "snorlax",
    description: "Snorlax is a Normal type Pokémon introduced in Generation 1. It is known as the Sleeping Pokémon."
    },
    "144": {
    name: "articuno",
    description: "Articuno is an Ice/Flying type Pokémon introduced in Generation 1. It is known as the Freeze Pokémon."
    },
    "145": {
    name: "zapdos",
    description: "Zapdos is an Electric/Flying type Pokémon introduced in Generation 1. It is known as the Electric Pokémon."
    },
    "147": {
    name: "dratini",
    description: "Dratini is a Dragon type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon."
    },
    "148": {
    name: "dragonair",
    description: "Dragonair is a Dragon type Pokémon introduced in Generation 1. It is known as the Dragon Pokémon."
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