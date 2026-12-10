import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditarCliente = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, datos_cliente] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    empresa: "",
  });

  useEffect(() => {
    const consultar_api = async () => {
      try {
        const respuesta = await fetch(`http://localhost:5000/clientes/${id}`);
        const datos = await respuesta.json();
        datos_cliente(datos);
      } catch (error) {
        console.log(error);
      }
    };

    consultar_api();
  }, [id]);

  const editarCliente = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre", cliente.nombre);
    formData.append("apellido", cliente.apellido);
    formData.append("email", cliente.email);
    formData.append("telefono", cliente.telefono);
    formData.append("empresa", cliente.empresa);

    const imagen = e.currentTarget.elements.imagen.files[0];
    if (imagen) {
      formData.append("imagen", imagen);
    }

    try {
      const respuesta = await fetch(`http://localhost:5000/clientes/${id}`, {
        method: "PUT",
        body: formData,
      });
      const datos = await respuesta.json();

      if (respuesta.ok) {
        alert("Cliente editado correctamente." + datos.mensaje);
        navigate("/clientes");
      } else {
        alert("No se pudo editar el cliente");
      }
    } catch (error) {
      console.log(error);
      alert("Error");
    }
  };

  const leerDatos = (e) => {
    datos_cliente({
      ...cliente,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <h2>Editar Cliente</h2>

      <form onSubmit={editarCliente}>
        <legend>Llena todos los campos</legend>

        <div className="campo">
          <label htmlFor="nombre">Nombre:</label>
          <input
            id="nombre"
            type="text"
            placeholder="Nombre"
            name="nombre"
            value={cliente.nombre}
            onChange={leerDatos}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="apellido">Apellido:</label>
          <input
            id="apellido"
            type="text"
            placeholder="Apellido"
            name="apellido"
            value={cliente.apellido}
            onChange={leerDatos}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            placeholder="Email"
            name="email"
            value={cliente.email}
            onChange={leerDatos}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="telefono">Teléfono:</label>
          <input
            id="telefono"
            type="tel"
            placeholder="Teléfono"
            name="telefono"
            value={cliente.telefono}
            onChange={leerDatos}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="empresa">Empresa:</label>
          <input
            id="empresa"
            type="text"
            placeholder="Empresa"
            name="empresa"
            value={cliente.empresa}
            onChange={leerDatos}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="imagen">Imagen:</label>
          <input
            id="imagen"
            type="file"
            name="imagen"
            accept="image/jpeg,image/png,image/webp"
          />
        </div>

        <div className="enviar">
          <input
            type="submit"
            className="btn btn-azul"
            value="Guardar Cambios"
          />
        </div>
      </form>
    </div>
  );
};

export default EditarCliente;
