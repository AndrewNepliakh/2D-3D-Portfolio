import "../MainBody.css"
import "./AboutMe.css"
import PageHeader from "./PageHeader.jsx";

function AboutMe() {
    return (
        <div className="page">
            <PageHeader title={"About me"} subTitle={"Digital Artist"}></PageHeader>
        </div>
    );
}

export default AboutMe;