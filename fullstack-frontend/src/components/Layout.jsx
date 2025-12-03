import Link from 'next/link';
import { useRouter } from 'next/router'; 
import { useEffect, useState } from 'react'; 
import Cookies from 'js-cookie';

const Header = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Función de chequeo mejorada: Solo actualiza si el estado cambia
  const checkAuthStatus = () => {
    const hasToken = !!Cookies.get('token');
    // Evitamos el "setState" si el valor ya es el correcto (Solución al warning)
    if (isAuthenticated !== hasToken) {
      setIsAuthenticated(hasToken);
    }
  };

  // Llama a la función al cambiar la ruta o el estado de autenticación
  useEffect(() => {
    checkAuthStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.asPath, isAuthenticated]); 

  // Función para cerrar sesión
  const handleLogout = () => {
    Cookies.remove('token'); 
    setIsAuthenticated(false);
    router.push('/login');
  };

  return (
    // CAMBIO: Usamos 'text-gray-300' en lugar de 'text-white' para un tono más suave
    <header className="bg-gray-800 text-gray-300 shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/">
          <span className="text-2xl font-bold text-indigo-400 cursor-pointer">
            FullStack App
          </span>
        </Link>
        <div className="flex space-x-4">
          <Link href="/">
            <span className="hover:text-white transition duration-150 cursor-pointer">Inicio (SSG)</span>
          </Link>
          <Link href="/dashboard">
            <span className="hover:text-white transition duration-150 cursor-pointer">Dashboard (SSR)</span>
          </Link>
          <Link href="/external-api">
            <span className="hover:text-white transition duration-150 cursor-pointer">API Externa</span>
          </Link>

          {isAuthenticated ? (
            <button 
              onClick={handleLogout} 
              className="text-red-400 hover:text-red-300 transition duration-150"
            >
              Salir
            </button>
          ) : (
            <>
              <Link href="/login">
                <span className="hover:text-white transition duration-150 cursor-pointer">Login</span>
              </Link>
              <Link href="/register">
                <span className="hover:text-white transition duration-150 cursor-pointer">Registro</span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        {children}
      </main>
      <footer className="bg-gray-200 text-gray-600 text-center py-3 mt-8">
        © 2025 South Texas College - Full Stack Developer Bootcamp
      </footer>
    </div>
  );
};

export default Layout;