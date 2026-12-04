import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function Home() {
  const [consultas, setConsultas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarConsultas() {
    setLoading(true);
    setErro('');
    try {
      const { data } = await api.get('/api/consultas');
      setConsultas(data);
    } catch (err) {
      setErro(err.response?.data?.message || 'Erro ao carregar consultas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarConsultas();
  }, []);

  async function handleExcluir(id) {
    if (!confirm('Deseja realmente excluir esta consulta?')) return;
    try {
      await api.delete(`/api/consultas/${id}`);
      setConsultas((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setErro(err.response?.data?.message || 'Erro ao excluir consulta.');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-5xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Consultas Agendadas</h2>
          <Link
            to="/consultas/nova"
            className="bg-teal-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-800"
          >
            + Novo Agendamento
          </Link>
        </div>

        {erro && <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">{erro}</div>}

        {loading ? (
          <p className="text-slate-600 animate-pulse">Carregando agendamentos...</p>
        ) : consultas.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center text-slate-500">
            Nenhuma consulta agendada ainda. Clique em "+ Novo Agendamento".
          </div>
        ) : (
          <div className="grid gap-4">
            {consultas.map((c) => (
              <div key={c.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-slate-800">{c.paciente}</h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-medium">
                      {c.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    <strong>Médico:</strong> {c.medico?.nome} ({c.medico?.especialidade})
                  </p>
                  <p className="text-sm text-slate-500">
                    <strong>Data/Hora:</strong> {new Date(c.dataHora).toLocaleString('pt-BR')}
                  </p>
                  {c.observacoes && <p className="text-xs text-slate-500 mt-1">Obs: {c.observacoes}</p>}
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/consultas/editar/${c.id}`}
                    className="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => handleExcluir(c.id)}
                    className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 cursor-pointer"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}