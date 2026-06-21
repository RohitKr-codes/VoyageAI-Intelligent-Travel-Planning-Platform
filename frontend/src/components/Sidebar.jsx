import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "🏠",
    },
    {
      name: "Create Trip",
      path: "/create-trip",
      icon: "✈️",
    },
    {
      name: "Saved Trips",
      path: "/saved-trips",
      icon: "🗺️",
    },
  ];

  return (
    <aside className="sidebar">

      <div className="logo">

        <h1>TravelAI</h1>

        <span>
          Smart Planner
        </span>

      </div>

      <nav>

        {links.map((link) => (

          <Link
            key={link.path}
            to={link.path}
            className={
              location.pathname ===
              link.path
                ? "active-link"
                : ""
            }
          >
            <span>{link.icon}</span>

            {link.name}
          </Link>

        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;