import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const usuario = localStorage.getItem('usuario');

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login');
  }

  return (
    <nav className="bg-teal-700 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight">
          VitaCare Clínica
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link to="/" className="hover:underline">Consultas</Link>
          <Link to="/consultas/nova" className="bg-white text-teal-800 px-3 py-1.5 rounded font-medium hover:bg-teal-50">
            + Nova Consulta
          </Link>
          <span className="text-teal-200 hidden sm:inline">Olá, {usuario}</span>
          <button
            onClick={handleLogout}
            className="bg-teal-900 px-3 py-1.5 rounded hover:bg-teal-950 cursor-pointer"
          >
            Sair
          </button>
        </div>
      </div>
    </nav>
  );
}