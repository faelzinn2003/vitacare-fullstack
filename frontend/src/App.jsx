import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ConsultaForm from './pages/ConsultaForm';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/consultas/nova"
          element={
            <ProtectedRoute>
              <ConsultaForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/consultas/editar/:id"
          element={
            <ProtectedRoute>
              <ConsultaForm />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}