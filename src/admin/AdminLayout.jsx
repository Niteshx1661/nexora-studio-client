// import { Link, Outlet } from "react-router-dom";

// const AdminLayout = () => {
//   return (
//     <div className="flex min-h-screen">
//       <aside className="w-64 bg-gray-800 text-white p-6">
//         <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
//         <ul className="space-y-3">
//           <li><Link to="/admin">Dashboard</Link></li>
//           <li><Link to="/admin/add-project">Add Project</Link></li>
//           <li><Link to="/admin/add-client">Add Client</Link></li>
//           <li><Link to="/admin/contacts">Contacts</Link></li>
//           <li><Link to="/admin/subscribers">Subscribers</Link></li>
//         </ul>
//       </aside>

//       <main className="flex-1 p-8 bg-gray-50">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;


import { Link, Outlet, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `block px-4 py-2 rounded transition ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-700"
    }`;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">Nexora Admin</h2>

        <nav className="space-y-2">
          <Link to="/admin" className={linkClass("/admin")}>
            📊 Dashboard
          </Link>
          <Link to="/admin/add-project" className={linkClass("/admin/add-project")}>
            📁 Add Project
          </Link>
          <Link to="/admin/add-client" className={linkClass("/admin/add-client")}>
            👤 Add Client
          </Link>
          <Link to="/admin/contacts" className={linkClass("/admin/contacts")}>
            📬 Contacts
          </Link>
          <Link to="/admin/subscribers" className={linkClass("/admin/subscribers")}>
            📧 Subscribers
          </Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
