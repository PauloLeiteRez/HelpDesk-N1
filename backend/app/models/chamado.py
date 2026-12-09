from pydantic import BaseModel


class Chamado(BaseModel):
    nome: str
    email: str
    problema: str
    categoria: str
    status: str = "ABERTO"
    