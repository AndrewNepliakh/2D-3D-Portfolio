import "../MainBody.css"
import "./AboutMe.css"
import PageHeader from "./PageHeader.jsx";

function AboutMe() {
    return (
        <div className="page">
            <div className="about-background"></div>
            <PageHeader title={"About me"} subTitle={"Digital Artist"}></PageHeader>
            <div className="page-content">
                <div className="summary-content">
                    <div className="photo-container">
                        <img className="photo" src="/images/Avatar.png" alt="Avatar"></img>
                    </div>
                    <div className="summary-container">
                        <span className="summary-text">
                            <span style={{ fontSize: "26px", fontWeight: "700" }}>Hi, I’m <span style={{ color: "var(--accent-Blue)"}}>Andrii!</span></span><br/><br/>
                            Multidisciplinary Digital Artist with experience in 2D art, 3D modeling, and motion design. I have worked on mobile games, creating UI graphics, character concepts, and game props. My 3D work includes modeling props and environmental assets for both game development and non-gaming projects. I also create motion graphics and animations, combining original artwork with video footage to produce engaging visual content. 
                            <br/><br/>I enjoy exploring different visual styles, experimenting with creative techniques, and bringing ideas to life through digital art.
                        </span>
                    </div>
                </div>
                <div className="technologies">
                    
                </div>
            </div>
        </div>
    );
}

export default AboutMe;