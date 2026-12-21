
import { Users, LayoutDashboard, Star, ContactRound } from "lucide-react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">
          <Users size={25} />
        </div>

        <h2>ConnectHub</h2>
      </div>

      <div className="sidebar-menu">

        <p className="menu-label">MAIN MENU</p>

        <div className="menu-item active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

        <div className="menu-item">
          <ContactRound size={20} />
          <span>Contacts</span>
        </div>

        <div className="menu-item">
          <Star size={20} />
          <span>Favourites</span>
        </div>

      </div>

      <div className="sidebar-footer">
        <p>ConnectHub</p>
        <small>Contact Directory v1.0</small>
      </div>

    </aside>
  );
}

export default Navbar;
