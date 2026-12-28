import "../MainBody.css"
import "./Animation.css"
import PageHeader from "./PageHeader.jsx";
import ProjectCard from "./ProjectCard.jsx";
import projects from "../../../data/projects.js";
import assetPath from "../../../utils/assetPath.js";

function Animation() {
    return (
        <div className="page">
            <div
                className="animation-background"
                style={{
                    backgroundImage: `url(${assetPath("/images/Motion/SplashScreen.webp")})`,
                    maskImage: `url(${assetPath("/images/PngMask.webp")})`,
                    WebkitMaskImage: `url(${assetPath("/images/PngMask.webp")})`
                }}
            ></div>
            <PageHeader title={"Animation"} subTitle={"Animation projects"}></PageHeader>
            <div className="page-grid-content">
                {Object.entries(projects)
                    .filter(([id, project]) => project.category === "animation")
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

export default Animation;