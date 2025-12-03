import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Package, ShoppingCart } from "lucide-react";

export const NavBar = () => {
  const { itemsCount } = useContext(CartContext);

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold flex items-center gap-2">
          <Package size={28} />
          Ecommerce
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-blue-200 transition">Home</Link>
          <Link to="/cadastro" className="hover:text-blue-200 transition">Cadastrar</Link>
          <Link to="/carrinho" className="relative hover:text-blue-200 transition flex items-center">
            <ShoppingCart size={24} />
            {itemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {itemsCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;