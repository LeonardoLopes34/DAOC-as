import React from 'react';
import { Link } from "react-router-dom";

export const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
      <h1 className="text-9xl font-bold text-gray-200">404</h1>
      <h2 className="text-3xl font-semibold text-gray-700 mt-4">Página não encontrada</h2>
      <p className="text-gray-500 mt-2 mb-8">O que você procura não está aqui ou foi removido.</p>
      
      <Link 
        to="/" 
        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
      >
        Voltar para Home
      </Link>
    </div>
  );
};

export default NotFound;