import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function ConsultaForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [paciente, setPaciente] = useState('');
  const [dataHora, setDataHora] = useState('');
  const [status, setStatus] = useState('AGENDADA');
  const [observacoes, setObservacoes] = useState('');
  const [medicoId, setMedicoId] = useState('');
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarDados() {
      try {
        const resMedicos = await api.get('/api/medicos');
        setMedicos(resMedicos.data);
        if (resMedicos.data.length > 0 && !id) {
          setMedicoId(resMedicos.data[0].id);
        }

        if (id) {
          const resConsulta = await api.get(`/api/consultas/${id}`);
          const c = resConsulta.data;
          setPaciente(c.paciente);
          setDataHora(c.dataHora.slice(0, 16));
          setStatus(c.status);
          setObservacoes(c.observacoes || '');
          setMedicoId(c.medico.id);
        }
      } catch (err) {
        setErro(err.response?.data?.message || 'Erro ao carregar dados do formulário.');
      }
    }
    carregarDados();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErro('');
    const payload = { paciente, dataHora, status, observacoes, medicoId: Number(medicoId) };

    try {
      if (id) {
        await api.put(`/api/consultas/${id}`, payload);
      } else {
        await api.post('/api/consultas', payload);
      }
      navigate('/');
    } catch (err) {
      setErro(err.response?.data?.message || 'Erro ao salvar consulta.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-xl mx-auto p-6">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-xl font-bold text-slate-800">
            {id ? 'Editar Consulta' : 'Agendar Nova Consulta'}
          </h2>

          {erro && <div className="bg-red-100 text-red-700 p-3 rounded text-sm">{erro}</div>}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Paciente</label>
            <input
              type="text"
              required
              value={paciente}
              onChange={(e) => setPaciente(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Médico</label>
            <select
              value={medicoId}
              onChange={(e) => setMedicoId(e.target.value)}
              required
              className="w-full border rounded-lg px-3 py-2"
            >
              {medicos.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nome} — {m.especialidade} ({m.crm})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Data e Hora</label>
            <input
              type="datetime-local"
              required
              value={dataHora}
              onChange={(e) => setDataHora(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="AGENDADA">AGENDADA</option>
              <option value="CONCLUIDA">CONCLUIDA</option>
              <option value="CANCELADA">CANCELADA</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Observações</label>
            <textarea
              rows="3"
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-teal-700 text-white px-5 py-2 rounded-lg font-medium hover:bg-teal-800 disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Salvando...' : 'Salvar'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="bg-slate-200 text-slate-700 px-5 py-2 rounded-lg font-medium hover:bg-slate-300 cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}