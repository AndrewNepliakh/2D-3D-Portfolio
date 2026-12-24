import projects from "../../../data/projects.js"
import "./ProjectPage.css"
import "../MainBody.css"

import {useParams} from "react-router";
import ProjectPageHeader from "./ProjectPageHeader.jsx";
import LinkPlask from "./LinkPlask.jsx";

function ProjectPage(props) {
    const {projectId} = useParams();

    const project = projects[projectId];

    return (
        <div className="page">
            <div className="two-d-arts-background"></div>
            <ProjectPageHeader
                title={project.title}
                description={project.description}
                category={project.category}>
            </ProjectPageHeader>
            
            <div className="project-page-content-container">
                <div className="project-page-images-container">
                    {project.images.map((image, index) => (
                        <img className="project-image" key={index} src={image} alt={`Project image: ${index}`}/>))}
                </div>
                <div className="project-page-description-container">
                    <span className="project-page-description-text">
                        {project.summary}
                    </span>
                    <div className="project-page-links-container">
                        {project.links.map((link, index) => (
                            <LinkPlask icon={link.icon} href={link.url} text={link.text}/>
                        ))}

                    </div>
                </div>
            </div>

        </div>
    );
}

export default ProjectPage;