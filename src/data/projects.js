function createLink(icon, url, text) {
    return {
        icon: icon,
        url: url,
        text: text
    };
}

function createProject(category, title, description, images, summary, links) {
    return {
        category: category,
        title: title,
        description: description,
        images: images,
        summary: summary,
        links: links
    };
}

const projects = {
    "coin-realm": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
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
        ]
    ),

    "time-of-doubt": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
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
        ]
    ),

    "doom-dawn": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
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
        ]
    ),

    "t-l-a": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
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
        ]
    ),

    "track-covers": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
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
        ]
    ),

    "babys-shit": createProject(
        "arts-2d",
        "Coin Realm",
        "Game art project",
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
        ]
    )
}

export default projects;