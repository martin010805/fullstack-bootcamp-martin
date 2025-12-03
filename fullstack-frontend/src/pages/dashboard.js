import { api } from '../hooks/useApi';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { useRouter } from 'next/router';

const DashboardPage = ({ items, error }) => {
  const router = useRouter();
  
  // Lógica para manejar la eliminación de un Item (DELETE /items/:id)
  const handleDelete = async (itemId) => {
    // Usamos confirm para confirmar la acción
    if (!window.confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
      return;
    }
    
    try {
      await api.delete(`/items/${itemId}`);
      // Recargar la página para actualizar la lista visualmente
      router.replace(router.asPath); 
    } catch (err) {
      alert('Error al eliminar el item: ' + (err.response?.data?.message || err.message));
    }
  };

  // Si hubo error al cargar (ej: token vencido), mostramos mensaje detallado
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg shadow-sm max-w-lg">
          <h3 className="text-lg font-bold mb-2">Error de Carga (SSR)</h3>
          <p className="mb-4 font-mono text-sm bg-white p-2 rounded border border-red-100">
            {error}
          </p>
          <p className="text-sm">
            Si es un error de conexión, verifica que el Backend esté corriendo en el puerto correcto.
            <br />
            Si es de sesión, <Link href="/login" className="underline font-bold hover:text-red-900">inicia sesión nuevamente</Link>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center border-b pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900">Mis Elementos</h1>
        <Link href="/items/create">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition duration-150 flex items-center">
            <span className="text-xl mr-2">+</span> Crear Nuevo
          </button>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
          <p className="text-gray-500 text-lg mb-4">Aún no has creado ningún elemento.</p>
          <Link href="/items/create">
            <span className="text-indigo-600 hover:text-indigo-800 font-medium cursor-pointer">
              ¡Crea el primero ahora!
            </span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item._id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition duration-200">
              <h2 className="text-xl font-bold text-gray-800 mb-2 truncate">{item.name}</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3 h-16">
                {item.description || "Sin descripción"}
              </p>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
                <Link href={`/items/${item._id}`}>
                  <button className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-md hover:bg-yellow-200 transition text-sm font-medium">
                    Editar
                  </button>
                </Link>
                <button 
                  onClick={() => handleDelete(item._id)}
                  className="px-3 py-1.5 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition text-sm font-medium"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Implementación de Server-Side Rendering (SSR)
export const getServerSideProps = async ({ req }) => {
  const token = req.cookies.token; 

  if (!token) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    };
  }

  try {
    const response = await api.get('/items', {
        headers: {
            // CORRECCIÓN: El backend espera 'x-auth-token', no 'Authorization'
            'x-auth-token': token 
        }
    });

    return {
      props: { 
        items: response.data,
        error: null
      },
    };

  } catch (err) {
    // 4. MEJORA: Capturamos el mensaje real del error para mostrarlo en pantalla
    console.error("Error SSR Dashboard:", err.message);
    
    // Si es error de conexión (backend apagado o URL mal), el mensaje suele ser "connect ECONNREFUSED"
    const errorMessage = err.response?.data?.message || err.message || "Error desconocido";

    return {
      props: {
        items: [],
        error: errorMessage // Enviamos el error real al componente
      }
    };
  }
};

export default DashboardPage;