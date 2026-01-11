import { useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Yakin ingin logout?");
    if (!confirmLogout) return;

    localStorage.removeItem("token");
    navigate("/admin");
  };

  return (
    <div className="w-full bg-[#43BCC9] text-white px-10 py-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">LoveSkin Admin</h1>

      <button
        onClick={handleLogout}
        className="bg-white text-[#43BCC9] px-4 py-2 rounded font-semibold hover:opacity-90"
      >
        Logout
      </button>
    </div>
  );
};

export default AdminNavbar;
