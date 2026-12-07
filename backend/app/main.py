from fastapi import FastAPI, HTTPException, Response, status

from .db import conectar
from .schemas import Lote, LoteNuevo

app = FastAPI(title="API de registro de lotes", version="1.0.0")


@app.get("/api/lotes", response_model=list[Lote])
def listar_lotes():
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute(
            "SELECT id, nombre, area, descripcion, cantidad "
            "FROM lotes ORDER BY id"
        )
        return cursor.fetchall()


@app.post(
    "/api/lotes",
    response_model=Lote,
    status_code=status.HTTP_201_CREATED,
)
def crear_lote(datos: LoteNuevo):
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute(
            "INSERT INTO lotes (nombre, area, descripcion, cantidad) "
            "VALUES (%s, %s, %s, %s)",
            (datos.nombre, datos.area, datos.descripcion, datos.cantidad),
        )
        nuevo_lote = Lote(id=cursor.lastrowid, **datos.model_dump())
        conexion.commit()
    return nuevo_lote


@app.delete("/api/lotes/{lote_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_lote(lote_id: int):
    with conectar() as conexion, conexion.cursor() as cursor:
        cursor.execute("DELETE FROM lotes WHERE id = %s", (lote_id,))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="No existe un lote con ese ID")
        conexion.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
