import NavButton from './NavButton.jsx';
import './Sidebar.css';

function Sidebar(props) {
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
                <NavButton to={'/about'} icon={'/icons/UserIcon.svg'} activeClassName="about">
                    about me
                </NavButton>

                <NavButton to={'/2darts'} icon={'/icons/2DArtsIcon.svg'} activeClassName="arts-2d">
                    2d arts
                </NavButton>

                <NavButton to={'/3darts'} icon={'/icons/3DArtsIcon.svg'} activeClassName="arts-3d">
                    3d Arts
                </NavButton>

                <NavButton to={'/animation'} icon={'/icons/AnimationIcon.svg'} activeClassName="animation">
                    animation
                </NavButton>
            </nav>
            
            <div className="bottom-container">
                <div className="divider"></div>
            </div>
        </aside>
    );
}

export default Sidebar;



