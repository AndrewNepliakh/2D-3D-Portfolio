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
                <ProjectCard image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"} descrition={"game art project"}></ProjectCard>
                <ProjectCard image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"} descrition={"game art project"}></ProjectCard>
                <ProjectCard image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"} descrition={"game art project"}></ProjectCard>
                <ProjectCard image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"} descrition={"game art project"}></ProjectCard>
                <ProjectCard image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"} descrition={"game art project"}></ProjectCard>
                <ProjectCard image={"/images/CoinRealms-proj-thub.png"} name={"Coin Realm"} descrition={"game art project"}></ProjectCard>
            </div>
        </div>
    );
}

export default TwoDArts;