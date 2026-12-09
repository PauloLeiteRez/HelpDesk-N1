
import sqlite3
from app.database.conexao import conectar


def salvar_chamado(chamado):
    conexao = conectar()

    conexao.execute("""
        INSERT INTO chamados (nome, email, problema, categoria, status)
        VALUES (?, ?, ?, ?, ?)
    """, (
        chamado.nome,
        chamado.email,
        chamado.problema,
        chamado.categoria,
        chamado.status
    ))

    conexao.commit()
    conexao.close()


def listar_chamados(status=None, limite=10, pagina=1, ordem="ASC", categoria=None):
    conexao = conectar()
    conexao.row_factory = sqlite3.Row

    deslocamento = (pagina - 1) * limite
    ordem = ordem.upper()

    if ordem not in ("ASC", "DESC"):
        ordem = "ASC"

    filtros = []
    valores = []

    if status:
        filtros.append("status = ?")
        valores.append(status)

    if categoria:
        filtros.append("categoria = ?")
        valores.append(categoria)

    consulta = "SELECT * FROM chamados"

    if filtros:
        consulta += " WHERE " + " AND ".join(filtros)

    consulta += f" ORDER BY id {ordem} LIMIT ? OFFSET ?"

    valores.extend([limite, deslocamento])

    resultado = conexao.execute(consulta, valores).fetchall()

    chamados = [dict(chamado) for chamado in resultado]

    conexao.close()
    return chamados
