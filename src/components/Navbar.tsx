
import { Users, LayoutDashboard, Star, ContactRound } from "lucide-react";
import "../styles/Navbar.css";

export type NavView = "dashboard" | "contacts" | "favourites";

interface NavbarProps {
  activeView?: NavView;
  onNavigate?: (view: NavView) => void;
}

function Navbar({ activeView = "dashboard", onNavigate }: NavbarProps) {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">
          <Users size={25} aria-hidden="true" />
        </div>

        <h2>ContactHub</h2>
      </div>

      <nav className="sidebar-menu" aria-label="Main menu">

        <p className="menu-label">MAIN MENU</p>

        <button
          type="button"
          className={`menu-item ${activeView === "dashboard" ? "active" : ""}`}
          aria-current={activeView === "dashboard" ? "page" : undefined}
          onClick={() => onNavigate?.("dashboard")}
        >
          <LayoutDashboard size={20} aria-hidden="true" />
          <span>Dashboard</span>
        </button>

        <button
          type="button"
          className={`menu-item ${activeView === "contacts" ? "active" : ""}`}
          aria-current={activeView === "contacts" ? "page" : undefined}
          onClick={() => onNavigate?.("contacts")}
        >
          <ContactRound size={20} aria-hidden="true" />
          <span>Contacts</span>
        </button>

        <button
          type="button"
          className={`menu-item ${activeView === "favourites" ? "active" : ""}`}
          aria-current={activeView === "favourites" ? "page" : undefined}
          onClick={() => onNavigate?.("favourites")}
        >
          <Star size={20} aria-hidden="true" />
          <span>Favourites</span>
        </button>

      </nav>

      <div className="sidebar-footer">
        <p>ContactHub</p>
        <small>Contact Directory v1.0</small>
      </div>

    </aside>
  );
}

export default Navbar;
