import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Register() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErro('');
    try {
      const { data } = await api.post('/auth/register', { nome, email, senha });
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', data.nome);
      navigate('/');
    } catch (err) {
      setErro(err.response?.data?.message || 'Erro ao cadastrar usuário.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4">
        <h1 className="text-2xl font-bold text-teal-700 text-center">Criar Conta — VitaCare</h1>
        {erro && <div className="bg-red-100 text-red-700 p-3 rounded text-sm">{erro}</div>}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
          <input
            type="text"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-teal-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-teal-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
          <input
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-teal-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-700 text-white py-2.5 rounded-lg font-medium hover:bg-teal-800 disabled:opacity-50 cursor-pointer"
        >
          {loading ? 'Cadastrando...' : 'Registrar'}
        </button>
        <p className="text-center text-sm text-slate-600">
          Já possui conta? <Link to="/login" className="text-teal-700 font-semibold hover:underline">Fazer login</Link>
        </p>
      </form>
    </div>
  );
}