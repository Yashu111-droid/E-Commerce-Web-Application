import { Link, useLocation } from "react-router-dom";

function BottomTabs() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const tabs = [
    { path: "/", label: "Shop" },
    { path: "/list", label: "List" },
    { path: "/addresses", label: "Addresses" },
  ];

  return (
    <nav className="bottom-tabs">
      {tabs.map((tab) => (
        <Link
          key={tab.path}
          to={tab.path}
          className={`bottom-tab ${isActive(tab.path) ? "bottom-tab--active" : ""}`}
        >
          <span className="label">{tab.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export default BottomTabs;
