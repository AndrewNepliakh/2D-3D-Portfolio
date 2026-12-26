import "./LinkPlask.css"
import assetPath from "../../../utils/assetPath.js";

function LinkPlask(props) {
    return (
        <div className="link-plask-container">
            <img className="link-plask-icon" src={assetPath(props.icon)} alt="Link icon"></img>
            <a className="link-plask-link" href={props.href} target="_blank" rel="noopener noreferrer">{props.text}</a>
        </div>
    );
}

export default LinkPlask;