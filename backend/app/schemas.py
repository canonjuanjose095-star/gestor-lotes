from pydantic import BaseModel, Field

class LoteNuevo(BaseModel):
    titulo:str=Field(min_length=1, max_length=80)

class Lote(LoteNuevo):
    id:int