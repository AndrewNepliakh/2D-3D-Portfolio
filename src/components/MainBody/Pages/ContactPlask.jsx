import "./ContactPlask.css"
import assetPath from "../../../utils/assetPath.js";

function ContactPlask(props) {
    return (
        <div className="contact-plask-container">
            <img className="contact-plask-icon" style={{width: props.width, height: props.height}} src={props.icon} alt="Phone icon"></img>
            <span className="content-plask-value">{props.value}</span>
        </div>
    );
}

export default ContactPlask;