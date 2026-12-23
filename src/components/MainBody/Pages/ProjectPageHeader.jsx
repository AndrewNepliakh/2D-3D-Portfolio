import "./ProjectPageHeader.css"

function ProjectPageHeader(props) {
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
            <div className="project-page-header-line"></div>
            <div className="project-page-header-back-arrow-icon"></div>
        </div>
    );
}

export default ProjectPageHeader;