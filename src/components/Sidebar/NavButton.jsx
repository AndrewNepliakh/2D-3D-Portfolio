import {NavLink} from 'react-router';
import './Sidebar.css';
import "./NavButton.css"

function NavButton(props) {
    const getClassName = ({ isActive }) =>
        isActive || props.forceActive
            ? `nav-button active ${props.activeClassName}`
            : "nav-button";
    
    return (
        <NavLink to={props.to} className={getClassName}>
        <div className="nav-button-highlighter"></div>
        <div className="nav-button-icon"
             style={{maskImage: `url(${props.icon})`}}></div>
        {props.children}
        </NavLink>
    )
}

export default NavButton;