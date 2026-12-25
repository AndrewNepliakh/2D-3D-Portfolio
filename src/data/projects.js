function createLink(icon, url, text) {
    return {
        icon: icon,
        url: url,
        text: text
    };
}

function createProject(category, title,  description, projThub, projThubObjPos, projBg, images, summary, links, projVideo) {
    return {
        category: category,
        title: title,
        description: description,
        projThub: projThub,
        projThubObjPos: projThubObjPos,
        projBg: projBg,
        images: images,
        summary: summary,
        links: links,
        projVideo: projVideo
    };
}

const projects = {
    "coin-realm": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
        "/images/CoinRealms-proj-thub.png",
        "top",
        "/images/2DBackground.png",
        [
            "/images/CoinRealm/CoinRealm_title.png",
            "/images/CoinRealm/Coin_wars.png",
            "/images/CoinRealm/Menu_screen.png"
        ],
        "Coin Realm is a perfect way to take part in battles " +
        "against your friends or bots. Win coins, achieve higher scores, " +
        "and become the ultimate winner!\n" +
        "\n" +
        "I worked on this project back in 2018 at Roll’n’Code, where I was responsible " +
        "for the 2D art design and illustration, including all game artwork and UI graphics. " +
        "I also created 3D models of real-world coins from different countries, " +
        "capturing their unique designs and details.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/icons/Behance.svg",
                    "https://www.behance.net/gallery/90791157/Coin-Realm-mobile-game",
                    "View on Behance"
                )
            }
        ],
        ""
    ),

    "time-of-doubt": createProject(
        "arts-2d",
        "Time of doubt",
        "2d asset pack",
        "/images/TimeOfDoubt-proj-thub.png",
        "top",
        "/images/TimeOtDoubt/Time-of-doubt_2psd.png",
        [
            "/images/TimeOtDoubt/Splashscreen.png",
            "/images/TimeOtDoubt/Autmn.png",
            "/images/TimeOtDoubt/Winter.png",
            "/images/TimeOtDoubt/Spring.png",
            "/images/TimeOtDoubt/Summer.png",
            "/images/TimeOtDoubt/Concepts.png"
        ],
        "Asset pack for a 2D game developed in Unity 3D, based on the Time of Doubt universe. " +
        "The collection features environment assets and characters across four seasonal " +
        "locations: autumn, winter, spring, and summer.\n" +
        "\n" +
        "My responsibilities included creating all 2D artwork, " +
        "designing the UI, producing character animations, and developing " +
        "character concept art. The project was completed in 2018 in " +
        "collaboration with Roll'n'Code.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/icons/Behance.svg",
                    "https://www.behance.net/gallery/90763431/Time-Of-Doubt-2D-Asset-Pack",
                    "View on Behance"
                )
            }
        ],
        "https://player.vimeo.com/video/385136121"
    ),

    "doom-dawn": createProject(
        "arts-2d",
        "Doom Down",
        "Game art project",
        "/images/DoomDawn-proj-thub.png",
        "",
        "/images/DoomDawn/Doom_dawn_Preview.png",
        [
            "/images/DoomDawn/Layer 1.png",
            "/images/DoomDawn/Layer 2.png",
            "/images/DoomDawn/Layer 3.png",
            "/images/DoomDawn/Layer 4.png",
            "/images/DoomDawn/BG.png"
        ],
        "The Doom Dawn is a concept for a post-apocalyptic game. " +
        "The main idea was to explore the future world from different perspectives and portray " +
        "it as a post-apocalyptic, technogenic environment. Medical staff, soldiers, engineers, " +
        "and ordinary people emerge from a bunker to build a new society and fight against mutants.\n" +
        "\n" +
        "I worked on this project in 2019, using photobashing techniques combined " +
        "with 3D modeling to achieve a more realistic visual style.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/icons/Behance.svg",
                    "https://www.behance.net/gallery/257508387/Doom-dawn",
                    "View on Behance"
                )
            }
        ],
        ""
    ),

    "t-l-a": createProject(
        "arts-2d",
        "The Lost Astronauts",
        "concept art project",
        "/images/TheLostAstronauts-proj-thub.png",
        "bottom",
        "/images/TLA/ZVF68IJxDiE.jpg",
        [
            "/images/CoinRealm/CoinRealm_title.png",
            "/images/CoinRealm/Coin_wars.png",
            "/images/CoinRealm/Menu_screen.png"
        ],
        "Coin Realm game is a perfect way to take part in battles against your friends or bots. " +
        "Just win coins, get more score and become a winner! " +
        "The project I made when worked with Roll’n’Code company. " +
        "Here I made an illustrations and 3D models of coins.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/icons/Behance.svg",
                    "https://www.behance.net/gallery/90810047/The-Lost-Astronauts-character-concept-arts",
                    "View on Behance"
                )
            }
        ],
        ""
    ),

    "track-covers": createProject(
        "arts-2d",
        "Track covers",
        "Track covers",
        "/images/TheLostAstronauts-proj-thub.jpg",
        "bottom",
        "",
        [
            "/images/CoinRealm/CoinRealm_title.png",
            "/images/CoinRealm/Coin_wars.png",
            "/images/CoinRealm/Menu_screen.png"
        ],
        "Coin Realm game is a perfect way to take part in battles against your friends or bots. " +
        "Just win coins, get more score and become a winner! " +
        "The project I made when worked with Roll’n’Code company. " +
        "Here I made an illustrations and 3D models of coins.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/images/CoinRealm/Behance.png",
                    "https://www.behance.net",
                    "View on Behance"
                )
            }
        ],
        ""
    ),

    "babys-shit": createProject(
        "arts-2d",
        "Baby's Shit",
        "Game art project",
        "/images/BabbysShit-proj-thub.png",
        "",
        "",
        [
            "/images/CoinRealm/CoinRealm_title.png",
            "/images/CoinRealm/Coin_wars.png",
            "/images/CoinRealm/Menu_screen.png"
        ],
        "Coin Realm game is a perfect way to take part in battles against your friends or bots. " +
        "Just win coins, get more score and become a winner! " +
        "The project I made when worked with Roll’n’Code company. " +
        "Here I made an illustrations and 3D models of coins.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/images/CoinRealm/Behance.png",
                    "https://www.behance.net",
                    "View on Behance"
                )
            }
        ],
        ""
    )
}

export default projects;