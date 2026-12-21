import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";
import Sidebar from "../components/Sidebar";

function PortfolioLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) return;

    const menuButton = menuButtonRef.current;

    document.querySelector<HTMLAnchorElement>("#portfolio-sidebar a")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [isMenuOpen]);

  return (
    <div className="portfolio-layout">
      <button
        ref={menuButtonRef}
        className="mobile-menu-toggle"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        aria-controls="portfolio-sidebar"
      >
        {isMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      {isMenuOpen && (
        <div className="mobile-menu-backdrop" onClick={closeMenu} />
      )}

      <Sidebar isOpen={isMenuOpen} onNavigate={closeMenu} />

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default PortfolioLayout;
