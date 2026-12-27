import NavButton from './NavButton.jsx';
import './Sidebar.css';
import {useLocation} from "react-router";
import projects from "../../data/projects.js";
import assetPath from "../../utils/assetPath.js";

function Sidebar(props) {
    const location = useLocation();
    const projectId = location.pathname.split("/")[2];
    const project = projects[projectId];
    const activeCategory = project?.category;
    
    return (
        <aside>
            <div className="title-container">
                <div className="name-title-container">
                    <span className="name-title">ANDRII NEPLIAKH</span>
                </div>

                <span className="portfolio-title text-shadow">
                     PORTFOLIO
                 </span>

                <div className="portfolio-specs-title-container">
                     <span className="portfolio-specs-title">
                         2D · 3D · Animation
                     </span>
                </div>
            </div>
            <nav className="navigation">
                <NavButton to={'/about'} icon={assetPath('/icons/UserIcon.svg')} activeClassName="about">
                    <span className="nav-label-desktop">about me</span>
                    <span className="nav-label-mobile">Info</span>
                </NavButton>

                <NavButton
                    to="/arts-2d"
                    icon={assetPath("/icons/2DArtsIcon.svg")}
                    activeClassName="arts-2d"
                    forceActive={activeCategory === "arts-2d"}
                >
                    <span className="nav-label-desktop">2d arts</span>
                    <span className="nav-label-mobile">2d</span>
                </NavButton>

                <NavButton 
                    to="/arts-3d"
                    icon={assetPath('/icons/3DArtsIcon.svg')} 
                    activeClassName="arts-3d"
                    forceActive={activeCategory === "arts-3d"}>
                    <span className="nav-label-desktop">3d arts</span>
                    <span className="nav-label-mobile">3d</span>
                </NavButton>

                <NavButton 
                    to="/animation" 
                    icon={assetPath('/icons/AnimationIcon.svg')} 
                    activeClassName="animation"
                    forceActive={activeCategory === "animation"}>
                    <span className="nav-label-desktop">animation</span>
                    <span className="nav-label-mobile">motion</span>
                </NavButton>
            </nav>
            
            <div className="bottom-container">
                <div className="divider"></div>
            </div>
        </aside>
    );
}

export default Sidebar;



