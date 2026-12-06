import { NavLink } from "react-router";
import profileImage from "../assets/profile.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navigationItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

interface SidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
}

function Sidebar({ isOpen, onNavigate }: SidebarProps) {
  return (
    <aside
      id="portfolio-sidebar"
      className={`sidebar ${isOpen ? "sidebar--open" : ""}`}
    >
      {" "}
      <div className="sidebar__profile">
        <div className="sidebar__portrait">
          <img src={profileImage} alt="Jason Popejoy" />
        </div>

        <h2>Jason Popejoy</h2>
        <p>Application Developer</p>
        <p>IT Support Specialist</p>
      </div>
      <nav className="sidebar__navigation" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__social">
        <a
          href="https://github.com/jaspopejoy"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/jaspopejoy/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
