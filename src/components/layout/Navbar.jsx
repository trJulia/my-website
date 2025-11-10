import { NavLink } from "react-router-dom";

export default function Navbar() {
  const link = ({ isActive }) =>
    `px-6 py-4 font-semibold text-lg tracking-wide transition-colors duration-200 ${
      isActive
        ? "text-brand-gold border-b-4 border-brand-gold"
        : "text-brand-gold hover:text-brand-cream"
    }`;

  return (
    <nav className="bg-brand-emerald shadow-md">
      <div className="flex justify-center space-x-6">
        <NavLink to="/" className={link} end>
          About Me
        </NavLink>
        <NavLink to="/being-engaged" className={link}>
          Being Engaged
        </NavLink>
        <NavLink to="/art" className={link}>
          Art
        </NavLink>
        <NavLink to="/writing" className={link}>
          Writing
        </NavLink>
        <NavLink to="/contact" className={link}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}
