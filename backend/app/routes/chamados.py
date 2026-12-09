from fastapi import APIRouter
from app.models.chamado import Chamado
from app.services.chamado_service import salvar_chamado, listar_chamados

router = APIRouter()


@router.post("/chamados")
def criar_chamado(chamado: Chamado):
    salvar_chamado(chamado)

    return {
        "mensagem": "Chamado cadastrado com sucesso!",
        "chamado": chamado
    }


@router.get("/chamados")
def listar_todos_chamados(
    status: str = None,
    categoria: str = None,
    limite: int = 10,
    pagina: int = 1,
    ordem: str = "ASC"
):
    return listar_chamados(status, limite, pagina, ordem, categoria)
