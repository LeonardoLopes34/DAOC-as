# Mini E-commerce React

Este projeto é um **mini E-commerce** desenvolvido em React, utilizando Context API e Json-Server para simular dados de produtos.

---

## Tecnologias e Conceitos Utilizados

- **React**  
- **Context API (`useContext`)**:  
    Permite que qualquer componente acesse os dados e funções do carrinho sem precisar passar props manualmente.
- **Json-Server**:  
    Simula um servidor local para testar endpoints e consumo de API, utilizando dados mockados.  
    - Funções disponíveis: `getProducts`, `getById`, `createProduct` e `deleteProduct`.  
    - Configurado para rodar na porta `3001`.
- **React Router Dom**:  
    Responsável pela navegação entre as telas.

---

## Estrutura de Pastas

- `pages/` → Telas da aplicação  
- `context/` → Contextos (Cart)  
- `components/` → Componentes reutilizáveis  
- `services/` → Funções para consumir a API  

---

## Funcionalidades

- Listagem de produtos  
- Adição de produtos através de um formulário com validação  
- Remoção de produtos  
- Adição de produtos ao carrinho  
- Controle de quantidade no carrinho:  
    - Não permite ultrapassar o estoque disponível  
    - Possibilidade de aumentar ou diminuir a quantidade  
    - Remoção de itens  
- Página **NotFound**  
- Tela de **detalhes do produto**

---

## Como Rodar o Projeto

1. Clonar o repositório:
```bash
git clone <repositório>
```

2. Instalar dependências:
```bash
npm install
```

3. Rodar o json-server:
```bash
npx json-server --watch db.json --port 3001
```

4. Rodar a aplicação:
```bash
npm start
```





## Video Explicativo

https://drive.google.com/drive/folders/19b3q2dQM4F4UVlGxEgp4h4iV6GCxuNsw?usp=sharing