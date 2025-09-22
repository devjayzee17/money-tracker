import { Outlet, Link, useNavigate } from "react-router-dom";

function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  return (
    <div>
      <nav className="flex items-center justify-between p-4 bg-gray-100 shadow-md">
        <div className="flex gap-4">
          <Link to="/" className="text-blue-600 hover:underline">Home</Link>
          <Link to="/about" className="text-blue-600 hover:underline">About</Link>
          <Link to="/dashboard" className="text-blue-600 hover:underline">Dashboard</Link>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-red-600 hover:underline"
        >
          Logout
        </button>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
