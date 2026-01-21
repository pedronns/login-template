# React Login Template

Um template simples de autenticação desenvolvido com **React**, focado em estudo de rotas, contexto de autenticação e componentização.

## Características

- Sistema de Login e Registro
- Armazenamento persistente com LocalStorage
- Componentes reutilizáveis
- Roteamento com React Router v6
- Estilização com Tailwind CSS
- Layout simples e moderno
- UI Components do Flowbite
- TypeScript com tipagem forte
- Login e logout
- Controle de autenticação via hook (`useAuth`)

## Pré-requisitos

- Node.js 16+ 
- npm ou yarn
- Git

## Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/pedronns/login-template.git
cd login-template
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173` (ou porta exibida no terminal)

## Estrutura do Projeto

```
src/
├── App.tsx                 # Componente raiz
├── main.tsx               # Ponto de entrada
├── App.css                # Estilos globais
├── index.css              # Estilos base
│
├── compiler/
│   └── types.tsx          # Definições de tipos TypeScript
│
├── components/
│   ├── Router.tsx         # Configuração de rotas
│   ├── NavBar.tsx         # Barra de navegação
│   ├── Footer.tsx         # Rodapé
│   ├── Input.tsx          # Componente de input
│   └── Loader.tsx         # Componente de carregamento
│
├── context/
│   └── AuthContext.tsx    # Context de autenticação
│
├── hooks/
│   ├── useAuth.tsx        # Hook para acessar autenticação
│   ├── useLocalStorage.tsx # Hook para LocalStorage
│   ├── useRegister.tsx    # Hook para registro
│   └── useUser.tsx        # Hook para usuário
│
├── helpers/
│   └── transformers.tsx   # Funções auxiliares
│
├── layout/
│   └── Index.tsx          # Layout principal
│
└── pages/
    ├── LoginPage.tsx      # Página de login
    ├── RegisterPage.tsx   # Página de registro
    ├── HomePage.tsx       # Página inicial
    └── ErrorPage.tsx      # Página de erro
```

## Autenticação

O projeto utiliza **Context API** para gerenciar o estado de autenticação globalmente.

### Como funciona:
1. O `AuthContext` armazena informações do usuário
2. O `useAuth` hook permite acessar o contexto em qualquer componente
3. Dados persistem no `LocalStorage` para manter a sessão ativa
4. As páginas são protegidas por verificação de autenticação

### Exemplo de uso:
```tsx
import { useAuth } from 'src/hooks/useAuth';

function MeuComponente() {
  const { user, setUser } = useAuth();
  
  return (
    <div>
      {user && <p>Bem-vindo, {user.name}!</p>}
    </div>
  );
}
```

## Estilos

O projeto combina:
- **Tailwind CSS** para estilização utilitária
- **Bootstrap** para componentes
- **Flowbite** para componentes React pré-feitos


## 🛠️ Tecnologias

- **React 18** - Biblioteca UI
- **React Router v6** - Roteamento
- **TypeScript** - Linguagem tipada
- **Tailwind CSS** - Estilização
- **Flowbite** - Componentes UI

## Dependências Principais

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.22.3",
  "typescript": "^5.2.2",
  "tailwindcss": "^3.4.3",
  "flowbite-react": "^0.8.0"
}
```

## Autor

Pedro nunes
