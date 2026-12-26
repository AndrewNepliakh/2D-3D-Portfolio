import "../MainBody.css"
import "./2DArts.css"
import PageHeader from "./PageHeader.jsx";
import ProjectCard from "./ProjectCard.jsx";
import projects from "../../../data/projects.js"
import assetPath from "../../../utils/assetPath.js";

function TwoDArts() {
    return (
        <div className="page">
            <div
                className="two-d-arts-background"
                style={{
                    backgroundImage: `url(${assetPath("/images/SplashScreen2D.png")})`,
                    maskImage: `url(${assetPath("/images/PngMask.png")})`,
                    WebkitMaskImage: `url(${assetPath("/images/PngMask.png")})`
                }}
            ></div>
            <PageHeader title={"2D Arts"} subTitle={"2D projects"}></PageHeader>
            <div className="page-grid-content">
                {Object.entries(projects)
                    .filter(([id, project]) => project.category === "arts-2d")
                    .map(([id, project]) => (
                    <ProjectCard
                        id={id}
                        image={project.projThub}
                        name={project.title}
                        descrition={project.description}
                        style={{objectPosition: `${project.projThubObjPos}`}}>
                    </ProjectCard>
                ))}
            </div>
        </div>
    );
}

export default TwoDArts;