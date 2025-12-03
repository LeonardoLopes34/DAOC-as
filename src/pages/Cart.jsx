import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, AlertCircle } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, total } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mb-6 flex justify-center text-gray-300">
          <ShoppingCart size={80} />
        </div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Seu carrinho está vazio</h2>
        <p className="text-gray-500 mb-8">Adicione alguns produtos para começar.</p>
        <button 
          onClick={() => navigate('/')} 
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Voltar para a Loja
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8 text-gray-800 flex items-center gap-2">
        <ShoppingCart /> Seu Carrinho
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="grow space-y-4">
          {cart.map(item => {
            const isMaxReached = item.quantity >= item.stock;
            
            return (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center gap-4 animate-fadeIn">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 object-cover rounded-md bg-gray-100" 
                  onError={(e) => e.target.src = 'https://placehold.co/100?text=Prod'}
                />
                
                <div className="grow">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">Un: R$ {item.price.toFixed(2)}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Estoque máx: {item.stock}</p>
                  
                  {isMaxReached && (
                    <p className="text-xs text-amber-600 mt-1 flex items-center gap-1 font-medium">
                      <AlertCircle size={12} />
                      Limite de estoque atingido
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-gray-600 transition disabled:opacity-30"
                      disabled={item.quantity <= 1}
                      aria-label="Diminuir quantidade"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-medium text-lg">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition
                        ${isMaxReached 
                          ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
                          : 'border-gray-300 hover:bg-gray-100 text-gray-600'}`}
                      disabled={isMaxReached}
                      aria-label="Aumentar quantidade"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right min-w-[120px]">
                  <p className="font-bold text-lg text-gray-800">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-xs hover:text-red-700 hover:underline mt-2 flex items-center justify-end gap-1 ml-auto transition"
                  >
                    <Trash2 size={14} /> Remover item
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:w-80 h-fit sticky top-24">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
            <h3 className="text-lg font-bold mb-4 text-gray-800">Resumo do Pedido</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.reduce((acc, i) => acc + i.quantity, 0)} itens)</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Frete</span>
                <span className="text-green-600 font-medium">Grátis</span>
              </div>
            </div>

            <div className="border-t pt-4 flex justify-between items-end mb-6">
              <span className="font-semibold text-gray-800">Total Geral</span>
              <span className="font-bold text-2xl text-blue-600">R$ {total.toFixed(2)}</span>
            </div>

            <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg hover:shadow-green-200 active:scale-95 transform duration-100">
              Finalizar Compra
            </button>
            
            <button 
              onClick={() => navigate('/')}
              className="w-full mt-3 text-blue-600 text-sm font-medium hover:underline text-center block"
            >
              Continuar Comprando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;