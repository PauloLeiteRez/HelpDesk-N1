from fastapi import FastAPI
from app.database.conexao import criar_tabela
from app.routes.chamados import router as chamados_router

app = FastAPI()

criar_tabela()

app.include_router(chamados_router)


@app.get("/")
def inicio():
    return {"mensagem": "API HelpDesk-N1 funcionando!"}