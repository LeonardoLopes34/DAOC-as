import { useEffect } from "react";
import { useState } from "react";
import { api } from "../services/api";
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

export const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getProducts().then((data) => {
            setProducts(data);
            setLoading(false);
    });
}, []);

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin text-blue-600" size={48} /></div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Produtos em Destaque</h1>
      {products.length === 0 ? (
        <p className="text-gray-500">Nenhum produto cadastrado.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                     onError={(e) => e.target.src = 'https://placehold.co/400?text=Sem+Imagem'} />
              </div>
              <div className="p-4 flex flex-col grow">
                <h2 className="text-lg font-semibold text-gray-800 mb-2 truncate">{product.name}</h2>
                <p className="text-2xl font-bold text-blue-600 mb-2">R$ {product.price.toFixed(2)}</p>
                <div className="mt-auto">
                  {product.stock > 0 ? (
                    <Link to={`/produto/${product.id}`} className="block w-full text-center bg-blue-100 text-blue-700 py-2 rounded-md font-medium hover:bg-blue-200 transition">
                      Ver Detalhes
                    </Link>
                  ) : (
                    <button disabled className="w-full bg-gray-200 text-gray-500 py-2 rounded-md cursor-not-allowed font-medium">
                      Esgotado
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
    
}

export default Home;