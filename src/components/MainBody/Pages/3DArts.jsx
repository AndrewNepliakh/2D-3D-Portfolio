import "../MainBody.css"
import "./3DArts.css"
import PageHeader from "./PageHeader.jsx";
import ProjectCard from "./ProjectCard.jsx";
import projects from "../../../data/projects.js";
import assetPath from "../../../utils/assetPath.js";

function ThreeDArts() {
    return (
        <div className="page">
            <div
                className="three-d-arts-background"
                style={{
                    backgroundImage: `url(${assetPath("/images/SplashScreen3D.webp")})`,
                    maskImage: `url(${assetPath("/images/PngMask.webp")})`,
                    WebkitMaskImage: `url(${assetPath("/images/PngMask.webp")})`
                }}
            ></div>
            <PageHeader title={"3D Arts"} subTitle={"3D projects"}></PageHeader>
            <div className="page-grid-content">
                {Object.entries(projects)
                    .filter(([id, project]) => project.category === "arts-3d")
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

export default ThreeDArts;