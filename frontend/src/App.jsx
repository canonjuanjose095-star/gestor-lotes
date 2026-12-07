
import { useEffect, useState } from 'react';

const formularioVacio = {
  nombre: '',
  area: '',
  descripcion: '',
  cantidad: '',
};

export default function App() {
  const [lotes, setLotes] = useState([]);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [esError, setEsError] = useState(false);

  async function cargarLotes() {
    setCargando(true);
    try {
      const respuesta = await fetch('/api/lotes');
      if (!respuesta.ok) throw new Error('No se pudo consultar el inventario.');
      setLotes(await respuesta.json());
      setMensaje('');
      setEsError(false);
    } catch (error) {
      setMensaje(error.message || 'No se pudo conectar con la API.');
      setEsError(true);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarLotes();
  }, []);

  function cambiarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  async function registrarLote(evento) {
    evento.preventDefault();
    if (guardando) return;

    setGuardando(true);
    setMensaje('');
    setEsError(false);

    try {
      const respuesta = await fetch('/api/lotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formulario.nombre.trim(),
          area: Number(formulario.area),
          descripcion: formulario.descripcion.trim(),
          cantidad: Number(formulario.cantidad),
        }),
      });

      if (!respuesta.ok) {
        const detalle = await respuesta.json().catch(() => ({}));
        throw new Error(detalle.detail || 'No se pudo registrar el lote.');
      }

      const nuevoLote = await respuesta.json();
      setLotes((actuales) => [...actuales, nuevoLote]);
      setFormulario(formularioVacio);
      setMensaje(`Lote registrado con ID ${nuevoLote.id}.`);
    } catch (error) {
      setMensaje(error.message || 'No se pudo conectar con la API.');
      setEsError(true);
    } finally {
      setGuardando(false);
    }
  }

  async function retirarLote(lote) {
    setMensaje('');
    setEsError(false);

    try {
      const respuesta = await fetch(`/api/lotes/${lote.id}`, {
        method: 'DELETE',
      });

      if (!respuesta.ok) {
        const detalle = await respuesta.json().catch(() => ({}));
        throw new Error(detalle.detail || 'No se pudo retirar el lote.');
      }

      setLotes((actuales) =>
        actuales.filter((elemento) => elemento.id !== lote.id)
      );

      setMensaje(`Se retiró el lote ${lote.nombre} (ID ${lote.id}).`);
    } catch (error) {
      setMensaje(error.message || 'No se pudo conectar con la API.');
      setEsError(true);
    }
  }

  return (
    <>
      <section className="panel">
        <h2>Registrar lote</h2>

        <form onSubmit={registrarLote}>
          <label>
            Nombre del cultivo:
            <input
              name="nombre"
              value={formulario.nombre}
              onChange={cambiarCampo}
              required
            />
          </label>

          <label>
            Área:
            <input
              name="area"
              type="number"
              value={formulario.area}
              onChange={cambiarCampo}
              required
            />
          </label>

          <label>
            Descripción:
            <input
              name="descripcion"
              value={formulario.descripcion}
              onChange={cambiarCampo}
              required
            />
          </label>

          <label>
            Cantidad de semillas:
            <input
              name="cantidad"
              type="number"
              value={formulario.cantidad}
              onChange={cambiarCampo}
              required
            />
          </label>

          <button type="submit" disabled={guardando}>
            {guardando ? 'Guardando...' : 'Registrar lote'}
          </button>
        </form>
      </section>

      <section className="panel">
        <h2>Lotes registrados</h2>

        {mensaje && (
          <p style={{ color: esError ? 'red' : 'green' }}>
            {mensaje}
          </p>
        )}

        {cargando ? (
          <p>Cargando lotes...</p>
        ) : lotes.length === 0 ? (
          <p>No hay lotes registrados.</p>
        ) : (
          lotes.map((lote) => (
            <div key={lote.id} className="panel">
              <h3>{lote.nombre}</h3>
              <p>Área: {lote.area}</p>
              <p>Descripción: {lote.descripcion}</p>
              <p>Cantidad de semillas: {lote.cantidad}</p>

              <button
                type="button"
                onClick={() => retirarLote(lote)}
              >
                Eliminar
              </button>
            </div>
          ))
        )}
      </section>
    </>
  );
}
