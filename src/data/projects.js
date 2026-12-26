function createLink(icon, url, text) {
    return {
        icon: icon,
        url: url,
        text: text
    };
}

function createProject(category, title, description, projThub, projThubObjPos, projBg, images, summary, links, projVideo) {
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
    //2D************************************************************************************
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
            "/images/TLA/Cover.png",
            "/images/TLA/IcH_FYp9ju0.jpg",
            "/images/TLA/mMzYwEvS19E.jpg",
            "/images/TLA/saEpqrMmRVc.jpg",
            "/images/TLA/655153290_18367632493165710_8135737209044801122_n.jpg",
            "/images/TLA/ZVF68IJxDiE.jpg",
            "/images/TLA/g_-K4GyIwVo.jpg",
            "/images/TLA/KCOQaI9QbuU.jpg",
            "/images/TLA/mf3GnKzbvXU.jpg",
            "/images/TLA/qkIM9VaEEtc.jpg"
        ],
        "The Lost Astronauts is a personal project based on an original fictional " +
        "universe I created as a game concept, which I hope to develop into a complete game in the future. " +
        "The project has been on hold for some time, but I occasionally return to it, expanding the universe " +
        "and adding new ideas and artwork.",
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
        "/images/TrackCover/xKdfrFKQPuoz_U179Ejt1I-xDCVcEiMlYMb45Mkx-2kpDVLu-rQjvB2lU3Qbg4HR87a1MNi_pwTMWw.jpg",
        [
            "/images/TheLostAstronauts-proj-thub.jpg",
            "/images/TrackCover/xKdfrFKQPuoz_U179Ejt1I-xDCVcEiMlYMb45Mkx-2kpDVLu-rQjvB2lU3Qbg4HR87a1MNi_pwTMWw.jpg",
            "/images/TrackCover/ToXduL7pe_mMqviLrDFzU1BMOfjsRthGhLGzooKrQQLhQYPcKGVJRvdTg_1GiD1ExXanGFEy708Y-Q.jpg",
            "/images/TrackCover/H6c62jA_kOTB1TTLLC-oPNNHI2FTdkjYzbmW4fdVWUjkv-80le42dh9oUtkrIYx25Nzv7e7g.jpg",
            "/images/TrackCover/EKwuT8O3GGgrwp7OkjLf8XM_xws0W7ro7FHnIHJ61VMdBwYEaCP6spVmttsRl4eEMBt0GCp5.jpg",
            "/images/TrackCover/TIVjwsEgmoWGysBox37u4e32IhH3LPo2qbTma7P9QXFLhCZT2E6Vwj_n2Ua4GyZCBiJaol-N4Ag.jpg",
            "/images/TrackCover/iUDLTSHY3ZoSWxPt14oorLTgUmCNqtKrq8Tld4D6PjV9_zTuclsCMpJZdoJNefJDIBIBvIM60PbZ0zc-lPQDYn7-.jpg",
            "/images/TrackCover/0mdbd6eu1jexZh5EtyaHQBxChBehlhsDjY0GBuhy10lB9Yhe8knhY0ebzdgeC3KJoJFLsaSkpKxkSazJQirMMrMW.jpg",
            "/images/TrackCover/un-nz2w-34ECeSwngESSsNMFMSawLf1J7ao4SzsuTnrn4ywqQUJugKdGYUeSznfrpCRs-f78608.jpg"
        ],
        "Track Covers is a collection of artwork I create for singles and albums of my music project, " +
        "The Lost Astronauts. As I write new tracks, I design individual covers for them, primarily for use in social media posts.",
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

    "babys-shit": createProject(
        "arts-2d",
        "Baby's Shit",
        "Game art project",
        "/images/BabbysShit-proj-thub.png",
        "",
        "/images/BabysShit/photo_5292182436856932141_y.jpg",
        [
            "/images/BabysShit/photo_5282951242172803360_y.jpg",
            "/images/BabysShit/photo_5282951242172803365_y.jpg",
            "/images/BabysShit/photo_5282951242172803364_y.jpg",
            "/images/BabysShit/photo_5292182436856932141_y.jpg"
        ],
        "Baby's Shit was a commissioned game project for an Arab sheikh, " +
        "who wanted to create a game for his young son to help him transition " +
        "from using a potty to a regular toilet.\n" +
        "\n" +
        "I wasn't involved in the gameplay development, " +
        "but I was responsible for creating the game's " +
        "artwork and UI design. Quite an unusual and amusing project to work on!",
        [],
        ""
    ),
    //2D************************************************************************************
    
    //3D************************************************************************************
    "archi": createProject(
        "arts-3d",
        "ARchi",
        "3D art",
        "/images/ARchi/Splash.png",
        "top",
        "/images/ARchi/Splash.png",
        [
            "/images/ARchi/SplashScreen_IphoneX.png",
            "/images/ARchi/Inventory_IphoneX.png",
            "/images/ARchi/BlueCreature.png",
            "/images/ARchi/BedRoom.png",
            "/images/ARchi/Gym.png",
            "/images/ARchi/HomeRoom.png",
            "/images/ARchi/Kitchen.png"
        ],
        "ARchi is a virtual pet application that brings the classic " +
        "tamagotchi experience into augmented reality. Players can raise " +
        "and care for their own digital companion by feeding it, training it, " +
        "and taking care of its everyday needs.\n" +
        "\n" +
        "What makes ARchi unique is the ability to project your " +
        "pet into the real world using augmented reality, allowing it to " +
        "interact with its surroundings. The app also features a creative tool " +
        "that lets users draw custom textures directly onto their pet, giving each " +
        "companion a personal and distinctive appearance.",
        [
            {
                name: "Behance",
                ...createLink(
                    "/icons/Behance.svg",
                    "https://www.behance.net/gallery/77122499/ARchi?tracking_source=search_projects|RollnCode&l=18",
                    "View on Behance"
                )
            }
        ],
        ""
    ),

    "roll-n-code": createProject(
        "arts-3d",
        "Roll'n'Code",
        "3D portfolio",
        "/images/RollnCode3D/1.png",
        "top",
        "/images/RollnCode3D/RollncodeBG.png",
        [
            "/images/RollnCode3D/2.png",
            "/images/RollnCode3D/3.png",
            "/images/RollnCode3D/4.png",
            "/images/RollnCode3D/5.png",
            "/images/RollnCode3D/6.png",
            "/images/RollnCode3D/7.png",
            "/images/RollnCode3D/8.png"
        ],
        "Roll’n’Code is a collection of selected works created during my 3.5-year " +
        "collaboration with the company Roll’n’Code, where I worked as a multidisciplinary designer.\n" +
        "\n" +
        "Throughout this time, I contributed to a wide range of projects, " +
        "working across various creative disciplines, including 3D modeling, " +
        "animation, and graphic design. As part of an outsourcing team, I worked " +
        "on projects for different clients, and this portfolio served as a showcase " +
        "of our creative capabilities and work delivered to prospective and existing clients.",
        [
            {
                name: "Sketchfab",
                ...createLink(
                    "/icons/sketchfab-svg.svg",
                    "https://sketchfab.com/search?q=rollncode&type=models",
                    "View on Sketchfab"
                )
            },
            {
                name: "Behance",
                ...createLink(
                    "/icons/Behance.svg",
                    "https://www.behance.net/gallery/50225509/By-Nature?tracking_source=search_projects|RollnCode&l=14",
                    "View on Behance"
                )
            }
        ],
        "https://player.vimeo.com/video/384509026"
    ),

    "office-3d": createProject(
        "arts-3d",
        "Office 3D",
        "3D app",
        "/images/Office3D/Office3D.png",
        "top",
        "/images/Office3D/Office3D.png",
        [
            "/images/Office3D/Screenshot_1.png",
            "/images/Office3D/Screenshot_3.png",
            "/images/Office3D/Screenshot_4.png"
        ],
        "Office 3D is an interactive 3D recreation of the office where I worked, " +
        "designed to offer a virtual walkthrough of the entire workspace. " +
        "Users could freely explore its rooms, corridors, and hidden corners, " +
        "discovering the office from every angle.\n" +
        "\n" +
        "The application also featured augmented reality functionality, " +
        "allowing the 3D office model to be projected onto a real-world surface and " +
        "used as an intuitive navigation aid. Developed primarily as a demonstration project, " +
        "it showcased the potential of combining detailed 3D environments with AR technology for " +
        "interactive spatial exploration.",
        [],
        "https://player.vimeo.com/video/384869956"
    ),

    "cyber-sheep": createProject(
        "arts-3d",
        "CYBER SHEEP",
        "Unity game",
        "/images/CyberSheep/Artboard.png",
        "center -10px",
        "/images/CyberSheep/CyberSheepBG.png",
        [
            "/images/CyberSheep/0.png",
            "/images/CyberSheep/1.png",
            "/images/CyberSheep/2.png",
            "/images/CyberSheep/3.png",
            "/images/CyberSheep/4.png",
        ],
        "CYBER SHEEP was my first project at Roll’n’Code where I took on a dual role, " +
        "working not only as a 3D artist but also as a Unity Developer. " +
        "It marked an important step in expanding my skills from visual production into game development.\n" +
        "\n" +
        "This 3D Tower Defense demo was created as part of Roll’n’Code’s company portfolio. " +
        "During its development, I came up with the original concept, created all 3D and 2D artwork, " +
        "designed the UI, and implemented the entire game logic using the Unity engine.\n" +
        "\n" +
        "The game takes place in a secret bunker dedicated to artificial intelligence research and testing. " +
        "The protagonist is a cybernetic sheep, an experimental creation designed to carry out a series of tasks within the facility.",
        [ {
            name: "Behance",
            ...createLink(
                "/icons/Behance.svg",
                "https://www.behance.net/gallery/89743845/CYBER-SHEEP-Unity-game",
                "View on Behance"
            )
        }],
        "https://player.vimeo.com/video/380952819"
    ),

    "type-one": createProject(
        "arts-3d",
        "TYPE-0.1",
        "concept",
        "/images/TYPE-0.1/Type-0.png",
        "",
        "/images/TYPE-0.1/BG.png",
        [
            "/images/TYPE-0.1/Type-0.1.png",
            "/images/TYPE-0.1/Type-0.1-v.png",
            "https://drive.google.com/file/d/1qOFalFKRBeCWF5fPk4Fu9KX5oWwsaGCz/preview",
            "https://drive.google.com/file/d/1k2NjdFfmklan9ievnqDIoCcNtCuJVqUY/preview",
            "/images/TYPE-0.1/RagDollType-0.1.png",
            "https://drive.google.com/file/d/1x8IVLs5PGjKoQASswXtX9_fN6GxRyjI4/preview"
        ],
        "TYPE-0.1 is a reimagined and refined take on the original cyber-sheep " +
        "concept from the Cyber Sheep project. This personal reinterpretation explores a " +
        "redesigned logo and an updated character model, giving the robotic sheep a fresh visual identity.\n" +
        "\n" +
        "Alongside the redesign, I created a series of playful animations featuring a miniature, " +
        "knitted plush-toy version of the sheep. The project was primarily an experimental creative " +
        "exercise, made for fun and brought to life through 3D modeling, animation, and rendering.",
        [],
        
        "https://drive.google.com/file/d/1VllT2501Nk2lVIw3h1D5erBSZF9AZK9u/preview"
    ),
    //3D************************************************************************************

    //ANIMATION*****************************************************************************
    "MOTION": createProject(
        "animation",
        "MOTION design",
        "after effects",
        "/images/Motion/SplashScreen.png",
        "top",
        "/images/Motion/SplashScreen.png",
        [
            "https://player.vimeo.com/video/384603900",
            "https://player.vimeo.com/video/384604008",
            "https://player.vimeo.com/video/384604036",
            "https://player.vimeo.com/video/384604067",
            "https://player.vimeo.com/video/384603937"
        ],
        "Motion Design is a collection of motion graphics and animated videos " +
        "I created during my collaboration with EGW Writings. My work involved visually " +
        "interpreting and bringing to life various biblical quotations through animation, " +
        "motion graphics, and visual storytelling.\n" +
        "\n" +
        "The pieces featured here represent only a small selection of the work " +
        "I created throughout this collaboration. I also created a promotional " +
        "video for the release of EGW Writings 2.",
        [],
        "https://drive.google.com/file/d/1aKyQG_r5wHN3lRzqBVbpigfd9ckKhBIZ/preview"
    ),

    "Animations": createProject(
        "animation",
        "ANIMATION REALS",
        "miscellaneous",
        "/images/AnimationReals/Goodby_summer.png",
        "bottom",
        "/images/AnimationReals/Goodby_summer.png",
        [
            "https://player.vimeo.com/video/384871535",
            "https://player.vimeo.com/video/384871288",
            "https://player.vimeo.com/video/384871167",
            "https://player.vimeo.com/video/384870225",
            "https://player.vimeo.com/video/384514969",
            "https://player.vimeo.com/video/384869956",
            "https://drive.google.com/file/d/0By_yMNRYaTbDOG8xVHpqZWt3Q3M/preview"
        ],
        "Animation Reels is a collection of assorted animation projects " +
        "I've created over the years, both professionally and purely for fun. " +
        "It brings together a variety of experiments, creative exercises, and commissioned work, " +
        "reflecting different styles, techniques, and ideas I've explored along the way.",
        [],
        ""
    )
}

export default projects;