import sqlite3
from pathlib import Path

CAMINHO_BANCO = Path(__file__).resolve().parent / "helpdesk.db"


def conectar():
    conexao = sqlite3.connect(CAMINHO_BANCO)
    return conexao


def criar_tabela():
    conexao = conectar()

    conexao.execute("""
        CREATE TABLE IF NOT EXISTS chamados (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL,
            problema TEXT NOT NULL,
            categoria TEXT NOT NULL,
            status TEXT NOT NULL
        )
    """)

    conexao.commit()
    conexao.close()