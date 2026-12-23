function createLink(icon, url) {
    return {
        icon: icon,
        url: url
    };
}

function createProject(title, description, images, summary, links) {
    return {
        title: title,
        description: description,
        images: images,
        summary: summary,
        links: links
    };
}

const projects = {
    "coin-realm": createProject(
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
                    "https://www.behance.net"
                )
            }
        ]
    ),

    "time-of-doubt": createProject(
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
                    "https://www.behance.net"
                )
            }
        ]
    ),

    "doom-dawn": createProject(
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
                    "https://www.behance.net"
                )
            }
        ]
    ),

    "t-l-a": createProject(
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
                    "https://www.behance.net"
                )
            }
        ]
    ),

    "track-covers": createProject(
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
                    "https://www.behance.net"
                )
            }
        ]
    ),

    "babys-shit": createProject(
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
                    "https://www.behance.net"
                )
            }
        ]
    )
}

export default projects;