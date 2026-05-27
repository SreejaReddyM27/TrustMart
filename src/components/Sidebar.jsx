import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Dashboard</h2>

      <ul>
        <li><Link to="/vendor/dashboard">Vendor</Link></li>
        <li><Link to="/admin/dashboard">Admin</Link></li>
      </ul>

    </div>
  );
}

export default Sidebar;