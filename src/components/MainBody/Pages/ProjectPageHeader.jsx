import "./ProjectPageHeader.css"
import { useNavigate } from "react-router";

function ProjectPageHeader(props) {
    const navigate = useNavigate();
    
    return (
        <div className="project-page-header">
            <div className="project-page-header-title-container">
                <span className="project-page-header-title">
                    {props.title}
                </span>
                <span className="project-page-header-description">
                    {props.description}
                </span>
            </div>
            <div className="project-page-header-line">{props.category}</div>
            <div className="project-page-header-back-arrow-icon" onClick={() => navigate(props.category)}></div>
        </div>
    );
}

export default ProjectPageHeader;