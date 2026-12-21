import './App.css';
import {NavLink, Navigate, Route, Routes} from 'react-router';
import Sidebar from './components/Sidebar/Sidebar.jsx';
import MainBody from "./components/MainBody/MainBody.jsx";

function App() {
    return (
        <div className="main-container">
            <Sidebar/>
            <MainBody/>
        </div>
    )
}

export default App