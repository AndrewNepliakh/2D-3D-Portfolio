import "../MainBody.css"
import "./Animation.css"
import PageHeader from "./PageHeader.jsx";
import ProjectCard from "./ProjectCard.jsx";
import projects from "../../../data/projects.js";

function Animation() {
    return (
        <div className="page">
            <div className="animation-background"></div>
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