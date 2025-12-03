import { useState } from 'react';
import { useRouter } from 'next/router';
// Asegúrate de que el archivo useApi.js exista en src/hooks/
import { api } from '../../hooks/useApi';

const CreateItemPage = () => {
  const [form, setForm] = useState({ name: '', description: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      // POST /items (Envía el nuevo ítem al Backend)
      await api.post('/items', form); 
      
      setMessage('Item creado exitosamente. Redirigiendo...');
      setTimeout(() => router.push('/dashboard'), 1500);
      
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error al crear item.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Crear Nuevo Elemento</h1>

      {message && <div className="bg-green-100 text-green-700 p-3 rounded-md mb-4">{message}</div>}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nombre</label>
          <input 
            type="text" 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            required 
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Ej: Comprar leche"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Descripción</label>
          <textarea 
            name="description" 
            value={form.description} 
            onChange={handleChange} 
            required 
            rows="4"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Ej: Leche descremada, 2 litros"
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading} 
          className={`w-full py-3 px-4 rounded-md shadow-sm text-sm font-medium text-white ${isLoading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'} transition duration-150`}
        >
          {isLoading ? 'Guardando...' : 'Crear Elemento'}
        </button>
      </form>
    </div>
  );
};

export default CreateItemPage;