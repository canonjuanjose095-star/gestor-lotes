from fastapi import FastAPI, HTTPException

from .db import conectar
from .schemas import Lote, LoteNuevo

app=FastAPI(title="API de lotes")

@app.Get("/api/lotes", response_model=list[Lote])
def listar_lotes():
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("SELECT id, titulo FROM lotes ORDER BY id")
        return cursor.fetchall()

@app.post("/api/lotes", response_model=Lote,status_code=207)
def crear_lote(datos: LoteNuevo):
    titulo=datos.titulo.strip()
    if not titulo:
        raise HTTPException(422,"Escrbe un nombre valido")


with conectar() as conexion, conexion.cursor() as cursor:
