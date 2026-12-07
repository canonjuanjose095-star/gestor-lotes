from decimal import Decimal

from pydantic import BaseModel, Field, field_validator


class LoteNuevo(BaseModel):
    nombre: str = Field(min_length=1, max_length=100)
    area: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    descripcion: str = Field(min_length=1, max_length=500)
    cantidad: int = Field(gt=0)

    @field_validator("nombre", "descripcion")
    @classmethod
    def texto_no_vacio(cls, valor: str) -> str:
        valor_limpio = valor.strip()
        if not valor_limpio:
            raise ValueError("Este campo no puede contener solo espacios")
        return valor_limpio


class Lote(LoteNuevo):
    id: int
