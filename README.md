# HelpDesk-N1 — Sistema de Gerenciamento de Chamados Técnicos

## Sobre o projeto

O HelpDesk-N1 é um projeto desenvolvido para simular uma Central de Atendimento de TI, permitindo o registro e o acompanhamento de chamados técnicos.

O objetivo é aplicar conhecimentos práticos de desenvolvimento web, programação Python, construção de APIs REST e organização de sistemas, utilizando como referência atividades comuns do suporte técnico de primeiro nível (N1).

O projeto possui uma interface web e uma API backend desenvolvidas separadamente, como parte do processo de aprendizagem.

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

### Interface web
- Abertura de chamados técnicos.
- Identificação do usuário e descrição do problema.
- Classificação por categoria.
- Controle de status dos chamados.
- Armazenamento dos dados no navegador utilizando LocalStorage.

### API backend
- Cadastro de chamados técnicos.
- Consulta de chamados técnicos.
- Filtros por status e categoria.
- Ordenação crescente e decrescente.
- Paginação dos resultados.
- Persistência de dados utilizando SQLite.
- Documentação interativa com Swagger.
- Teste automatizado com Pytest.

**Observação:** a interface web e a API backend ainda funcionam de forma independente, sem integração entre elas.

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
│   └── arquitetura.md
├── .gitignore
├── index.html
└── README.md
```

## Como executar o projeto

### Frontend

1. Abra a pasta do projeto no Visual Studio Code.
2. Execute o arquivo `index.html` utilizando a extensão Live Server.

### Backend

1. Abra a pasta do projeto no Visual Studio Code.
2. Abra o terminal na pasta principal do projeto.
3. Crie o ambiente virtual:

```powershell
py -m venv .venv
```

4. Libere a execução dos scripts no PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```
5. Ative o ambiente virtual:

```powershell
.\.venv\Scripts\Activate.ps1
```

6. Instale as dependências:

```powershell
py -m pip install fastapi uvicorn pytest
```

7. Inicie o servidor:

```powershell
py -m uvicorn app.main:app --reload --app-dir backend
```

8. Acesse a documentação interativa da API:

http://127.0.0.1:8000/docs

## Testes automatizados

Com o ambiente virtual ativado, execute:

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
- Utilizar Git e GitHub para controle de versão e publicação de projetos.

## Autor

Projeto desenvolvido para fins de aprendizado prático e construção de portfólio profissional na área de Tecnologia da Informação, com foco em Help Desk e Suporte Técnico N1.
