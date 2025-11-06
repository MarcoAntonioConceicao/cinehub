# 🎬 CineHub - Plataforma de Filmes com TMDb e SQLite


## 📖 SOBRE O PROJETO

O **CineHub** é uma aplicação web moderna desenvolvida em **React + Node.js**, inspirada em uma plataforma de streaming.  
Possui interface imersiva com **design cinematográfico**, integração com a API do **TMDb**, e persistência local de dados com **SQLite**.

Com o CineHub, você pode:
- 🔍 Pesquisar filmes e visualizar informações detalhadas  
- 💖 Adicionar e remover favoritos com transições animadas  
- 🔗 Compartilhar listas personalizadas por link  
- 🌈 Navegar por uma interface estilizada e responsiva

> 💡 Projeto desenvolvido para avaliação técnica da empresa **Verzel**, cumprindo requisitos de Front-End e Back-End.

---

## 🖼️ VISUAL DO PROJETO

### 🏠 Página Inicial
![Home CineHub](./screenshots/home.png)

### 🎞️ Página de Pesquisa
![Pesquisa CineHub](./screenshots/cards.png)

### ⭐ Página de Favoritos
![Favoritos CineHub](./screenshots/favoritos.png)

### 🔗 Compartilhamento de Lista
![Compartilhamento CineHub](./screenshots/compartilhar.png)

### 🎞️ Página de Detalhes do Filme
![Detalhes CineHub](./screenshots/detalhes.png)


---

## 🧩 ARQUITETURA DO PROJETO
```
cinehub/
│
├── public/                 -> Arquivos estáticos do React
├── src/                    -> Código-fonte do front-end
│   ├── components/         -> Componentes reutilizáveis
│   ├── context/            -> Context API para gerenciamento de favoritos
│   ├── pages/              -> Páginas principais (Home, Favorites, Details, Shared)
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
└── README.markdown
```

---

## 🚀 TECNOLOGIAS UTILIZADAS

### ⚛️ FRONT-END
- React  
- React Router DOM  
- Context API  
- CSS3 + animações suaves  
- Axios / Fetch  

### ⚙️ BACK-END
- Node.js  
- Express  
- SQLite3  

### 💾 BANCO DE DADOS
- SQLite (persistência local dos filmes favoritos)

---

## 🧠 DESTAQUES TÉCNICOS
- Uso da **Context API** para gerenciamento global de favoritos  
- Integração com **TMDb API** para busca e exibição de filmes  
- Design responsivo e cinematográfico em **CSS3**  
- Compartilhamento dinâmico com `navigator.share` e `clipboard`  
- Persistência local com **SQLite + Express**  
- Componentização modular no React  

---

## ⚙️ INSTALAÇÃO E EXECUÇÃO

### 1️⃣ Clonar o Repositório
```bash
git clone https://github.com/MarcoAntonioConceicao/cinehub.git
cd cinehub
```

### 2️⃣ Instalar Dependências
```bash
npm install
```

### 3️⃣ Executar o Servidor (Back-End)
```bash
node server/index.js
```
✅ Servidor disponível em: [http://localhost:5000](http://localhost:5000)

### 4️⃣ Executar o Front-End (React)
```bash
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
https://cinehub.vercel.app/shared/550,680,603
```
Esse link abre uma página de visualização compartilhada onde o usuário pode ver os filmes, mas **não alterar os favoritos**.

---

## 🖥️ DEPLOY
- 🌐 Front-End (Vercel): [https://cinehub.vercel.app](https://cinehub.vercel.app)
- ⚙️ Back-End (Render): *(em breve)*

---

## 🚧 PRÓXIMAS VERSÕES
- [ ] Login com autenticação JWT  
- [ ] Integração com trailers (YouTube API)  
- [ ] Modo escuro / claro automático  
- [ ] Histórico de filmes assistidos  
- [ ] Deploy completo do back-end

---

## 👨‍💻 AUTOR
Desenvolvido com ❤️ por **Marco Antônio da Conceição**  

📧 [conceicao.marco@edu.univali.br](mailto:conceicao.marco@edu.univali.br)  
💼 [LinkedIn](https://www.linkedin.com/in/marcoantonioconceicao)  
💻 [GitHub](https://github.com/MarcoAntonioConceicao)  
🎨 Design e Front-End criados manualmente.
