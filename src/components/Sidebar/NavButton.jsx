import {NavLink} from 'react-router';
import './Sidebar.css';
import "./NavButton.css"

function NavButton(props) {
    return (
        <NavLink to={props.to} className="nav-button">
        <div className="nav-button-highlighter"></div>
        <div className="nav-button-icon"
             style={{maskImage: `url(${props.icon})`}}></div>
        {props.children}
        </NavLink>
    )
}

export default NavButton;