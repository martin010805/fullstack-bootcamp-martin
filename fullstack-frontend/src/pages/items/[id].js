import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { api } from '../../hooks/useApi'; // Corregida la ruta a '../hooks/useApi' si estuviera en /src/pages/items/[id].js. Si está en [id].js, es un nivel más.

const EditItemPage = () => {
  const router = useRouter();
  // Obtener el ID del ítem desde la URL
  const { id } = router.query; 
  const [form, setForm] = useState({ name: '', description: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  // useEffect para cargar los datos del item
  useEffect(() => {
    if (id) {
      const fetchItem = async () => {
        try {
          // GET /items/:id
          const response = await api.get(`/items/${id}`);
          setForm({ name: response.data.name, description: response.data.description });
        } catch (err) {
          setError('No se pudo cargar el item.');
        } finally {
          setIsFetching(false);
        }
      };
      fetchItem();
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      // PUT /items/:id
      await api.put(`/items/${id}`, form); 
      
      setMessage('Item actualizado exitosamente. Redirigiendo...');
      setTimeout(() => router.push('/dashboard'), 1500);
      
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error al actualizar item.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <div className="text-center mt-20 text-xl font-medium text-indigo-600">Cargando Item...</div>;
  }
  
  if (error && !isFetching) {
    return <div className="text-center mt-20 text-red-600 bg-red-100 p-4 rounded-md">Error: {error}</div>;
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Item: {form.name}</h1>

      {message && <div className="bg-green-100 text-green-700 p-3 rounded-md mb-4">{message}</div>}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nombre del Item</label>
          <input 
            type="text" 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            required 
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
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
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
          ></textarea>
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading} 
          className={`w-full py-3 px-4 rounded-md shadow-sm text-sm font-medium text-white ${isLoading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'} transition duration-150`}
        >
          {isLoading ? 'Guardar Cambios' : 'Guardar Cambios'}
        </button>
      </form>
    </div>
  );
};

export default EditItemPage;