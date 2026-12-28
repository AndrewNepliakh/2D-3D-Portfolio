import projects from "../../../data/projects.js"
import "./ProjectPage.css"
import "../MainBody.css"
import assetPath from "../../../utils/assetPath.js";

import {useParams} from "react-router";
import {useState, useEffect} from "react";
import ProjectPageHeader from "./ProjectPageHeader.jsx";
import LinkPlask from "./LinkPlask.jsx";

function ProjectPage(props) {
    const {projectId} = useParams();
    const [selectedImage, setSelectedImage] = useState(null);
    const project = projects[projectId];
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        function handleScroll() {
            setShowScrollTop(window.scrollY > 500 && window.innerWidth > 768);
        }

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                setSelectedImage(null);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [projectId]);

    return (
        <div className="page">
            <div className="two-d-arts-background" style={{backgroundImage: `url(${assetPath(project.projBg)})`}}></div>
            <ProjectPageHeader
                title={project.title}
                description={project.description}
                category={project.category}>
            </ProjectPageHeader>
            
            <div className="project-page-content-container">
                {selectedImage && (
                    <div className="image-viewer" onClick={() => setSelectedImage(null)}>
                        <img src={assetPath(selectedImage)} alt="Full size preview"/>
                    </div>
                )}
                <div className="project-page-images-container">
                    {project.images.map((image, index) => (
                        image.startsWith("https:") ? (
                            <div className="project-image-video-container" key={index}>
                                <iframe
                                    src={image}
                                    title={`Project video: ${index}`}
                                    allow="autoplay; fullscreen; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        ) : (
                            <img
                                className="project-image"
                                key={index}
                                src={assetPath(image)}
                                alt={`Project image: ${index}`}
                                onClick={() => setSelectedImage(image)}
                            />
                        )
                    ))}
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
                    <div className="project-video-container">
                        <iframe
                            src={project.projVideo}
                            title="Project video"
                            allow="autoplay; fullscreen; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>
            {showScrollTop && (
                <button
                    className="scroll-top-button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <div className="scroll-top-arrow"></div>
                </button>
            )}
        </div>
    );
}

export default ProjectPage;