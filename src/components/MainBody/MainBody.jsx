import {Navigate, Route, Routes} from "react-router";
import "./MainBody.css"
import AboutMe from "./Pages/AboutMe.jsx";
import TwoDArts from "./Pages/2DArts.jsx";
import ThreeDArts from "./Pages/3DArts.jsx";
import Animation from "./Pages/Animation.jsx";
import projectPage from "./Pages/ProjectPage.jsx";
import ProjectPage from "./Pages/ProjectPage.jsx";

function MainBody(props) {
    return (
        <main className="main-body">
            <Routes>
                <Route path="/projects/:projectId" element={<ProjectPage/>}></Route>
                <Route path="/" element={<Navigate to="/about" replace/>}></Route>
                <Route path="/about" element={ <AboutMe/> }></Route>
                <Route path="/arts-2d" element={<TwoDArts/>}></Route>
                <Route path="/arts-3d" element={<ThreeDArts/>}></Route>
                <Route path="/animation" element={<Animation/>}></Route>
            </Routes>
        </main>
    );
}

export default MainBody;