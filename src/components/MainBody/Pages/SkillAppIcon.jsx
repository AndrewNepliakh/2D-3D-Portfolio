import "./SkillAppIcon.css"

function SkillAppIcon(props) {
    return (
        <div className="skill-app-icon-container">
            <img src={props.icon} alt="Skill icon"></img>
            <samp className="skill-app-name">{props.name}</samp>
        </div>
    );
}

export default SkillAppIcon;