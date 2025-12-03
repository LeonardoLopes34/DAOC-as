import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { Plus, Loader2 } from "lucide-react";
import { useRef } from "react";

export const CreateProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const nameRef = useRef(null);
  const descriptionRef = useRef(null);
  const priceRef = useRef(null);
  const stockRef = useRef(null);
  const imageRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const newErrors = {};
    let isValid = true;

    if (!formData.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!formData.description.trim()) newErrors.description = "Descrição é obrigatória";
    if (!formData.price || Number(formData.price) < 0) newErrors.price = "Preço inválido";
    if (!formData.stock || Number(formData.stock) < 0) newErrors.stock = "Estoque inválido";
    if (!formData.image.trim()) newErrors.image = "URL obrigatória";

    setErrors(newErrors);
    isValid = Object.keys(newErrors).length === 0;

    if (!isValid) {
      const firstErrorKey = Object.keys(newErrors)[0];
      
      const errorRefs = {
        name: nameRef,
        description: descriptionRef,
        price: priceRef,
        stock: stockRef,
        image: imageRef
      };

      const targetRef = errorRefs[firstErrorKey];
      if (targetRef && targetRef.current) {
        targetRef.current.focus();
      }
    }
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    };

    try {
      await api.createProduct(payload);
      navigate('/');
    } catch (error) {
      console.error(error);
      alert("Erro ao criar produto");
    } finally {
      setLoading(false);
    }
  };

 return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <Plus className="text-blue-600" /> Novo Produto
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Produto</label>
            <input 
              ref={nameRef} 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:ring-2 outline-none transition ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'}`}
              placeholder="Ex: Tênis Nike" 
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
            <textarea 
              ref={descriptionRef} 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              rows="3"
              className={`w-full p-3 border rounded-lg focus:ring-2 outline-none transition ${errors.description ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'}`}
              placeholder="Detalhes do produto..." 
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$)</label>
              <input 
                ref={priceRef} 
                type="number" 
                name="price" 
                step="0.01" 
                min="0" 
                value={formData.price} 
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 outline-none transition ${errors.price ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'}`}
                placeholder="0.00" 
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estoque Inicial</label>
              <input 
                ref={stockRef} 
                type="number" 
                name="stock" 
                min="0" 
                value={formData.stock} 
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 outline-none transition ${errors.stock ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'}`}
                placeholder="0" 
              />
              {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem</label>
            <input 
              ref={imageRef} 
              type="url" 
              name="image" 
              value={formData.image} 
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:ring-2 outline-none transition ${errors.image ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'}`}
              placeholder="https://..." 
            />
            {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={() => navigate('/')}
              className="w-1/3 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition">
              Cancelar
            </button>
            <button type="submit" disabled={loading}
              className="w-2/3 py-3 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition shadow-md disabled:opacity-70 flex justify-center items-center">
              {loading ? <Loader2 className="animate-spin" /> : 'Cadastrar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;