import React from 'react'; 

// Página de inicio estática (SSG) 

// Función de Next.js para Static Site Generation (SSG)
export async function getStaticProps() {
  const content = {
    title: "Bienvenido al Proyecto Full Stack",
    description: "Esta es una aplicación de demostración construida con Next.js (Pages Router) y un Backend Node.js/Express, cumpliendo con todos los requisitos del examen final.",
    features: [
      "Autenticación JWT y Hash de Contraseñas (bcrypt).",
      "CRUD de Items con API REST protegida.",
      "Manejo de estados con React Hooks (useState, useEffect, useRouter).",
      "Uso de Server-Side Rendering (SSR) y Static Site Generation (SSG).",
      "Consumo de API Externa y Uso de Cookies.",
    ],
    lastUpdated: new Date().toLocaleString(),
  };

  // Se retorna el contenido como props para la página
  return {
    props: {
      content,
    },
    revalidate: 60, // Opcional: Re-generar la página cada 60 segundos (ISR)
  };
}

const HomePage = ({ content }) => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">{content.title}</h1>
      <p className="text-xl text-gray-600 mb-8">{content.description}</p>

      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Requisitos Implementados:</h2>
        <ul className="list-disc list-inside space-y-2 text-lg text-gray-700 ml-4">
          {content.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-500 mr-2">✅</span> {feature}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-gray-500">
          Esta página fue generada estáticamente (SSG) el: {content.lastUpdated}
        </p>
      </div>

    </div>
  );
};

export default HomePage;