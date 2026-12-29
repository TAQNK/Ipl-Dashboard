import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { Menu, X, Globe, Sun, Moon } from "lucide-react";
import { Brand } from "../components/shared/Brand";
import { useTheme } from "../hooks/useTheme";

export function Shell() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <button className="menu-toggle" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <X size={22}/> : <Menu size={22}/>}
        </button>
        <nav className={menu ? "navigation open" : "navigation"} aria-label="Main navigation">
          {[["/", "Home"], ["/teams", "Teams"], ["/matches", "Matches"]].map(([path, label]) =>
            <NavLink key={path} to={path} end={path === "/"} onClick={() => setMenu(false)}>{label}</NavLink>)}
          <div className="mobile-social-links">
            <a href="https://tanishqpal.com" target="_blank" rel="noreferrer"><Globe size={16}/> My website</a>
            <a href="https://github.com/TAQNK/Ipl-Dashboard" target="_blank" rel="noreferrer"><img src="/company-icons/github.svg" alt=""/> GitHub</a>
            <a href="https://x.com/TanCoding" target="_blank" rel="noreferrer"><img src="/company-icons/x.svg" alt=""/> X</a>
          </div>
        </nav>
        <div className="header-links">
          <button className="theme-toggle" type="button" onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <a href="https://tanishqpal.com" target="_blank" rel="noreferrer" aria-label="Tanishq Pal website"><Globe size={17}/> <span>My website</span></a>
          <a href="https://github.com/TAQNK/Ipl-Dashboard" target="_blank" rel="noreferrer" aria-label="GitHub repository"><img src="/company-icons/github.svg" alt=""/> <span>GitHub</span></a>
          <a href="https://x.com/TanCoding" target="_blank" rel="noreferrer" aria-label="Tanishq Pal on X"><img src="/company-icons/x.svg" alt=""/> <span>X</span></a>
        </div>
      </div>
    </header>
    <main id="main" className="main-content" key={location.pathname}><Outlet /></main>
    <footer className="site-footer"><div className="footer-inner"><Brand/><span>Independent cricket analytics · 2008–2024</span></div></footer>
  </div>;
}

