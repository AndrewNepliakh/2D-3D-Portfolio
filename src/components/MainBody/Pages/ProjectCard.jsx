import "./ProjectCard.css"
import { useState } from 'react';
import {useNavigate} from "react-router";
import assetPath from "../../../utils/assetPath.js";

function ProjectCard(props) {
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();
    
    return (
        <div  className="project-card-container"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => {navigate(`/projects/${props.id}`)}}>
            <img className="project-card-image" style={props.style} src={assetPath(props.image)} alt="Project image"></img>
            <div className="project-card-description-plask">
                <div className="project-card-highlighter"></div>
                <div className="project-card-description-container">
                    <span className="project-card-project-name-text">{props.name}</span>
                    <span className="project-card-project-description-project-text">{props.descrition}</span>
                </div>
                <img className="project-card-go-to-arrow" src={assetPath("/icons/Goto.svg")} alt="Goto icon"></img>
            </div>
            {isHovered && <img className="project-card-glow" src={assetPath("/images/ProjectCardGlow.svg")} alt="ProjectCardGlow"></img>}
        </div>
    )
}

export default ProjectCard;