
# Arquitetura do Projeto HelpDesk-N1

## 1. Objetivo

O HelpDesk-N1 é um projeto de gerenciamento de chamados técnicos, desenvolvido para simular atividades de uma central de atendimento de TI, com foco em suporte técnico de primeiro nível (N1).

## 2. Organização do Projeto

O projeto está organizado em módulos para separar a interface web, o backend, o banco de dados, os testes e a documentação.

## 3. Tecnologias Utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript
- LocalStorage

### Backend
- Python
- FastAPI
- Uvicorn

### Banco de Dados
- SQLite

### Testes
- Pytest

## 4. Funcionalidades Implementadas

### Interface Web
- Abertura de chamados técnicos.
- Identificação do usuário.
- Classificação por categoria.
- Acompanhamento e atualização do status.
- Indicadores de chamados.

### API Backend
- Cadastro de chamados.
- Consulta de chamados.
- Filtros por status e categoria.
- Ordenação dos resultados.
- Paginação.
- Persistência de dados em SQLite.
- Documentação interativa com Swagger.
- Teste automatizado com Pytest.

## 5. Separação entre Frontend e Backend

A interface web e a API backend foram desenvolvidas separadamente e ainda não possuem integração direta.

A interface utiliza LocalStorage para armazenar os chamados no navegador, enquanto o backend utiliza SQLite para persistir os dados da API.

## 6. Decisões Técnicas

- Python foi escolhido para desenvolver o backend.
- FastAPI foi utilizado para construir a API REST.
- SQLite foi escolhido como banco de dados relacional.
- A separação do código em módulos facilita a organização e a manutenção.
- Pytest é utilizado para executar testes automatizados.
- Git e GitHub são utilizados para controle de versão e publicação do projeto.
