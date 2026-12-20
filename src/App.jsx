import './App.css'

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
                 <NavLink>
                     About me
                 </NavLink>
                 <a>
                     2D Arts
                 </a>
                 <a>
                     3D Arts
                 </a>
                 <a>
                     Animation
                 </a>
             </nav>
             <div className="bottom-container">
                 <div className="divider"></div>
             </div>
         </aside>
         
         <main>
             Content
         </main>
     </div>
  )
}

export default App