import './App.css';
import { NavLink, Navigate, Route, Routes } from 'react-router';
import NavButton from './components/NavButton.jsx';

function App() {
  return (
     <div className="main-container">
         <aside>
             <div className="title-container">
                 <div className="name-title-container">
                     <span className="name-title">ANDRII NEPLIAKH</span>
                 </div>
                 
                 <span className="portfolio-title text-shadow">
                     PORTFOLIO
                 </span>
                 
                 <div className="portfolio-specs-title-container">
                     <span className="portfolio-specs-title">
                         2D · 3D · Animation
                     </span>
                 </div>
             </div>
             <nav className="navigation">
                 <NavButton to={'/about'} icon={'/icons/UserIcon.svg'}>
                     about me
                 </NavButton>
                 <NavButton to={'/2darts'} icon={'/icons/2DArtsIcon.svg'}>
                     2d arts
                 </NavButton>
                 <NavButton to={'/3darts'} icon={'/icons/3DArtsIcon.svg'}>
                     3d Arts
                 </NavButton>
                 <NavButton to={'/animation'} icon={'/icons/AnimationIcon.svg'}>
                     animation
                 </NavButton>
             </nav>
             <div className="bottom-container">
                 <div className="divider"></div>
             </div>
         </aside>
         
         <main>
             <Routes>
                 <Route path="/" element={<Navigate to="/about" replace />}></Route>
                 <Route path="/about" element={<h1 style={{ textTransform: `uppercase`}}>About me</h1>}></Route>
                 <Route path="/2darts" element={<h1 style={{ textTransform: `uppercase`}}>2d arts</h1>}></Route>
                 <Route path="/3darts" element={<h1 style={{ textTransform: `uppercase`}}>3d Arts</h1>}></Route>
                 <Route path="/animation" element={<h1 style={{ textTransform: `uppercase`}}>animation</h1>}></Route>
             </Routes>
         </main>
     </div>
  )
}

export default App