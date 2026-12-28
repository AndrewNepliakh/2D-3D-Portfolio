import "../MainBody.css"
import "./AboutMe.css"
import PageHeader from "./PageHeader.jsx";
import ContactPlask from "./ContactPlask.jsx";
import SkillAppIcon from "./SkillAppIcon.jsx";
import assetPath from "../../../utils/assetPath.js";

function AboutMe() {
    return (
        <div className="page">
            <div
                className="about-background"
                style={{
                    backgroundImage: `url(${assetPath("/images/AboutBackground.webp")})`,
                    maskImage: `url(${assetPath("/images/PngMask.webp")})`,
                    WebkitMaskImage: `url(${assetPath("/images/PngMask.webp")})`
                }}
            ></div>
            <PageHeader title={"About me"} subTitle={"Digital Artist"}></PageHeader>
            <div className="page-content">
                <div className="summary-content">
                    <div className="photo-container">
                        <img className="photo" src={assetPath("/images/Avatar.webp")} alt="Avatar"></img>
                    </div>
                    <div className="summary-container">
                        <span className="summary-text">
                            <span style={{ fontSize: "26px", fontWeight: "700" }}>
                                Hi, I’m <span style={{ color: "var(--accent-Blue)"}}>Andrii!</span></span><br/><br/>
                            Multidisciplinary Digital Artist with experience in 2D art, 
                            3D modeling, and motion design. I have worked on mobile games, 
                            creating UI graphics, character concepts, and game props. 
                            My 3D work includes modeling props and environmental assets for 
                            both game development and non-gaming projects. I also create motion 
                            graphics and animations, combining original artwork with video footage 
                            to produce engaging visual content. 
                            <br/><br/>I enjoy exploring different visual styles, experimenting with 
                            creative techniques, and bringing ideas to life through digital art.
                        </span>
                        <div className="contacts-container">
                            <ContactPlask icon={assetPath('/icons/Phone.svg')} width={"20px"} height={"20px"} value={"+38 068 48 64 150"}/>
                            <ContactPlask icon={assetPath('/icons/Contacts.svg')} width={"21px"} height={"21px"} value={"andriinepliakh@gmail.com"}/>
                            <ContactPlask icon={assetPath('/icons/Telegram.svg')} width={"24px"} height={"24px"} value={"@kikozg"}/>
                        </div>
                    </div>
                </div>
                <div className="technologies">
                    <div className="software-skills-container">
                        <span className="software-skills-text">Software skills</span>
                        <div className="software-skills-line"></div>
                    </div>
                    <div className="apps">
                        <SkillAppIcon icon={assetPath("/icons/Photoshop.svg")} name={"Photoshop"}></SkillAppIcon>
                        <SkillAppIcon icon={assetPath("/icons/Illustrator.svg")} name={"Illustrator"}></SkillAppIcon>
                        <SkillAppIcon icon={assetPath("/icons/Flash.svg")} name={"Flash"}></SkillAppIcon>
                        <SkillAppIcon icon={assetPath("/icons/AfterEffects.svg")} name={"After Effects"}></SkillAppIcon>
                        <SkillAppIcon icon={assetPath("/icons/Figma.svg")} name={"Figma"}></SkillAppIcon>
                        <SkillAppIcon icon={assetPath("/icons/Blender.svg")} name={"Blender"}></SkillAppIcon>
                        <SkillAppIcon icon={assetPath("/icons/Unity.svg")} name={"Unity"}></SkillAppIcon>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutMe;