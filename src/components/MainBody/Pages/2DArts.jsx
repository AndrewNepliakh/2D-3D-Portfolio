import "../MainBody.css"
import "./2DArts.css"
import PageHeader from "./PageHeader.jsx";
import ProjectCard from "./ProjectCard.jsx";

function TwoDArts() {
    return (
        <div className="page">
            <div className="two-d-arts-background"></div>
            <PageHeader title={"2D Arts"} subTitle={"2D projects"}></PageHeader>
            <div className="page-grid-content">
                <ProjectCard id="coin-realm" image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"}
                             descrition={"game art project"}></ProjectCard>
                <ProjectCard id="time-of-doubt" image={"/images/TimeOfDoubt-proj-thub.png"} style={{objectPosition: "top"}}
                             name={"Time of doubt"} descrition={"2d asset pack"}></ProjectCard>
                <ProjectCard id="doom-dawn" image={"/images/DoomDawn-proj-thub.png"} name={"Doom Dawn"}
                             descrition={"game art project"}></ProjectCard>
                <ProjectCard id="t-l-a" image={"/images/TheLostAstronauts-proj-thub.png"} name={"The Lost Astronauts"}
                             descrition={"concept art project"}></ProjectCard>
                <ProjectCard id="track-covers" image={"/images/TheLostAstronauts-proj-thub.jpg"} style={{objectPosition: "bottom"}}
                             name={"Track covers"} descrition={"Track covers"}></ProjectCard>
                <ProjectCard id="babys-shit" image={"/images/BabbysShit-proj-thub.png"} name={"Baby's Shit"}
                             descrition={"game art project"}></ProjectCard>
            </div>
        </div>
    );
}

export default TwoDArts;