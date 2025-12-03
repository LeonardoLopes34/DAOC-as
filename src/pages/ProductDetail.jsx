import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { CartContext } from "../context/CartContext";
import { Loader2, AlertCircle, ShoppingCart, Trash2 } from "lucide-react";

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getProductById(id)
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Tem certeza que deseja deletar este produto?")) {
      await api.deleteProduct(id).then(() => { navigate("/"); });
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin text-blue-600" size={48} /></div>;
  if (error) return <div className="text-red-500 text-center mt-20">{error}</div>;

  const cartItem = cart.find(item => item.id === product.id);
  const currentQuantityInCart = cartItem ? cartItem.quantity : 0;
  const isMaxStockReached = currentQuantityInCart >= product.stock;

  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-blue-600 mb-4 flex items-center gap-1">
        &larr; Voltar
      </button>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/2 h-96 bg-gray-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover"
            onError={(e) => e.target.src = 'https://placehold.co/600?text=Sem+Imagem'} />
        </div>
        <div className="md:w-1/2 p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
              <button onClick={handleDelete} className="text-red-400 hover:text-red-600" title="Deletar Produto">
                <Trash2 size={20} />
              </button>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-bold text-blue-600">R$ {product.price.toFixed(2)}</span>
              <span className={`text-sm font-medium px-3 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {product.stock > 0 ? `${product.stock} em estoque` : 'Esgotado'}
              </span>
            </div>
          </div>

          <div>
            {isMaxStockReached && product.stock > 0 && (
              <div className="mb-3 text-amber-600 flex items-center gap-2 text-sm font-medium">
                <AlertCircle size={16} />
                Limite de estoque atingido no carrinho
              </div>
            )}

            <button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0 || isMaxStockReached}
              className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-colors
                ${product.stock === 0 || isMaxStockReached
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-blue-200'}`}
            >
              <ShoppingCart size={24} />
              {product.stock === 0 ? 'Indisponível' : 'Adicionar ao Carrinho'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;