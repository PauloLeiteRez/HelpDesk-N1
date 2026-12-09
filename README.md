# HelpDesk-N1 — Sistema de Gerenciamento de Chamados

## Sobre o projeto

O HelpDesk-N1 é um projeto desenvolvido para simular uma Central de Atendimento de TI, permitindo o registro, acompanhamento e gerenciamento de chamados técnicos.

O objetivo é aplicar conhecimentos práticos de desenvolvimento web, programação Python, construção de APIs e organização de sistemas, utilizando como referência processos comuns do suporte técnico de primeiro nível (N1).

## Tecnologias utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript
- LocalStorage

### Backend
- Python
- FastAPI
- SQLite
- Uvicorn
- Pytest

## Funcionalidades

- Abertura de chamados técnicos.
- Identificação do usuário e descrição do problema.
- Classificação por categoria.
- Controle de status dos chamados.
- Armazenamento de chamados no navegador.
- Cadastro e consulta de chamados pela API.
- Filtros por status e categoria.
- Ordenação crescente e decrescente.
- Paginação dos resultados.
- Documentação interativa da API com Swagger.
- Teste automatizado do backend.

## Estrutura do projeto

```text
HelpDesk-N1/
├── backend/
│   └── app/
│       ├── database/
│       ├── models/
│       ├── routes/
│       ├── schemas/
│       ├── services/
│       └── main.py
├── css/
│   └── style.css
├── js/
│   └── script.js
├── tests/
│   └── test_chamados.py
├── docs/
├── .gitignore
├── index.html
└── README.md
```

## Como executar o projeto

### Frontend

1. Abra a pasta do projeto no Visual Studio Code.
2. Execute o arquivo `index.html` utilizando a extensão Live Server.

### Backend

1. Abra o terminal na pasta principal do projeto.
2. Ative o ambiente virtual:

```powershell
.\.venv\Scripts\Activate.ps1
```

3. Inicie o servidor:

```powershell
py -m uvicorn app.main:app --reload --app-dir backend
```

4. Acesse a documentação interativa da API:

http://127.0.0.1:8000/docs

## Testes automatizados

Para executar os testes do backend, utilize:

```powershell
py -m pytest
```

## Objetivos de aprendizagem

- Praticar lógica de programação e desenvolvimento web.
- Desenvolver APIs REST com Python e FastAPI.
- Trabalhar com banco de dados SQLite.
- Organizar o código em módulos.
- Aplicar filtros, ordenação e paginação.
- Realizar testes automatizados.
- Utilizar ferramentas de desenvolvimento e documentação.

## Autor

Projeto desenvolvido para fins de aprendizado prático e construção de portfólio profissional na área de Tecnologia da Informação, com foco em Help Desk e Suporte Técnico N1.