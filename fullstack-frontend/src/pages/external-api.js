import { useEffect } from 'react';
import { useApi } from '../hooks/useApi'; 

// Usaremos la API pública de países como ejemplo
const EXTERNAL_API = 'https://restcountries.com/v3.1/region/america';

const ExternalApiPage = () => {
  // Usamos el hook personalizado para manejar la petición
  const { data: countries, isLoading, error, execute } = useApi([]); 

  // useEffect para disparar la petición al cargar el componente
  useEffect(() => {
    execute('GET', EXTERNAL_API);
  }, [execute]); 

  return (
    <div className="py-10">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Consumo de API Pública Externa</h1>
      <p className="text-lg text-gray-600 mb-8">
        Datos de países de América obtenidos en tiempo real usando un hook personalizado (useApi).
      </p>

      {isLoading && (
        <div className="text-center py-8">
          <svg className="animate-spin h-8 w-8 text-indigo-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-2 text-indigo-600">Cargando datos en tiempo real...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-md">
          Error al cargar la API: {error}
        </div>
      )}

      {/* Muestra un máximo de 15 países */}
      {countries.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.slice(0, 15).map(country => (
            <div key={country.cca2} className="bg-white p-5 rounded-lg shadow-md border border-gray-100">
              <div className="flex items-center space-x-3">
                <span className="text-4xl">{country.flag}</span>
                <h3 className="text-xl font-bold text-gray-800">{country.name.common}</h3>
              </div>
              <p className="mt-2 text-gray-600">Capital: {country.capital?.[0] || 'N/A'}</p>
              <p className="text-gray-600">Población: {country.population.toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExternalApiPage;