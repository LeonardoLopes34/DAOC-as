const API_URL = "http://localhost:3001/products";

export const api = {
  getProducts: async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Erro ao buscar produtos");
      return await response.json();
    } catch (error) {
      console.error("Erro na Api", error);
      return [];
    }
  },

  getProductById: async (id) => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error("Erro ao buscar produto");
    return await response.json();
  },

  createProduct: async (product) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return await response.json();
  },

  deleteProduct: async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE", });
    return { message: "Produto deletado com sucesso" }
  }
};