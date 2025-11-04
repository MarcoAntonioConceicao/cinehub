# 🎬 CineHub - Lista de Filmes com TMDb e Banco SQLite
---

## 📖 SOBRE O PROJETO
O **CineHub** é uma aplicação desenvolvida em **React + Node.js (Express)** que permite:
- 🔍 Pesquisar filmes usando a API do **The Movie Database (TMDb)**
- ⭐ Adicionar e remover filmes da **lista de favoritos**
- 🧾 Visualizar detalhes e notas (rating)
- 🔗 Compartilhar a lista de filmes favoritos via link
- 💾 Armazenar dados localmente em um **banco SQLite**

> 💡 Projeto desenvolvido para avaliação técnica da empresa **Verzel**, cumprindo os requisitos de Front-End e Back-End.

---

## 🧩 ARQUITETURA DO PROJETO
```
cinehub/
│
├── public/                 -> Arquivos estáticos do React
├── src/                    -> Código-fonte do front-end
│   ├── components/         -> Componentes reutilizáveis
│   ├── context/            -> Context API para gerenciamento de favoritos
│   ├── pages/              -> Páginas principais (Home, Favorites, Details)
│   └── services/           -> Comunicação com a API TMDb
│
├── server/                 -> Back-end com Express + SQLite
│   ├── controllers/        -> Lógica de controle (CRUD)
│   ├── db/                 -> Conexão e criação do banco de dados
│   ├── routes/             -> Rotas da API
│   └── index.js            -> Ponto de entrada do servidor
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 TECNOLOGIAS UTILIZADAS
### ⚛️ FRONT-END
- React  
- React Router DOM  
- Context API  
- CSS3 + Inline Styles  
- Axios / Fetch  

### ⚙️ BACK-END
- Node.js  
- Express  
- SQLite3  

### 💾 BANCO DE DADOS
- SQLite (persistência local dos filmes favoritos)

---

## ⚙️ INSTALAÇÃO E EXECUÇÃO
### 1️⃣ CLONAR O REPOSITÓRIO
```
git clone https://github.com/MarcoAntonioConceicao/cinehub.git
cd cinehub
```

### 2️⃣ INSTALAR DEPENDÊNCIAS
```
npm install
```

### 3️⃣ EXECUTAR O SERVIDOR (BACK-END)
```
node server/index.js
```
✅ Servidor disponível em: [http://localhost:5000](http://localhost:5000)

### 4️⃣ EXECUTAR O FRONT-END (REACT)
```
npm start
```
✅ Aplicação disponível em: [http://localhost:3000](http://localhost:3000)

---

## 🌐 ROTAS DA API
| Método | Rota | Descrição |
|:------:|:------|:-----------|
| **GET** | `/api/favorites` | Retorna todos os filmes favoritos |
| **POST** | `/api/favorites` | Adiciona um novo filme |
| **DELETE** | `/api/favorites/:id` | Remove um filme pelo ID |

---

## 💾 ESTRUTURA DO BANCO DE DADOS
O banco é criado automaticamente ao iniciar o servidor.  
Tabela: **favorites**

| Campo | Tipo | Descrição |
|:------|:------|:-----------|
| id | INTEGER | ID do filme (chave primária) |
| title | TEXT | Título do filme |
| poster_path | TEXT | Caminho do pôster |
| vote_average | REAL | Nota TMDb |

---

## 🔗 LÓGICA DE COMPARTILHAMENTO
O botão **"Compartilhar Favoritos"** gera um link com os IDs dos filmes salvos.  
Exemplo:
```
https://cinehub.vercel.app/?favorites=550,680,603
```
O link pode ser enviado para outro usuário, que poderá visualizar os mesmos filmes.

---

## 🌈 MELHORIAS FUTURAS
- [ ] Sistema de login (autenticação de usuário)  
- [ ] Deploy completo do backend (Render ou Railway)  
- [ ] Design refinado com artes do Photoshop (**CineHub Visual**)  
- [ ] Adição de trailers e sinopses detalhadas  

---

## 👨‍💻 AUTOR
**Marco Antônio da Conceição**  
📧 [conceicao.marco@edu.univali.br](mailto:conceicao.marco@edu.univali.br)  
💼 [LinkedIn](https://www.linkedin.com/in/marcoantonioconceicao)  
💻 [GitHub](https://github.com/MarcoAntonioConceicao)

---

## 🏁 LICENÇA
Este projeto é de uso acadêmico e foi desenvolvido com fins educacionais e demonstrativos.  
Desenvolvido com ❤️ por **Marco Antônio** — Projeto Técnico **Verzel 2025**
