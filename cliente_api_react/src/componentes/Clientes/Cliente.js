import React from "react";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

const Cliente = ({ cliente }) => {
  const { _id, nombre, apellido, telefono, empresa, email, imagen } = cliente;
  const eliminarCliente = async (idCliente) => {
    const result = await Swal.fire({
      title: "<strong>HTML <u>¿Estás seguro?</u></strong>",
      icon: "info",
      html: "Un cliente eliminado no se puede recuperar. ",
      showCloseButton: true,
      showCancelButton: true,
      focusConfirm: false,
      confirmButtonText: "Sí, eliminar",
      confirmButtonAriaLabel: "Thumbs up, great!",
      cancelButtonText: "Cancelar",
      cancelButtonAriaLabel: "Thumbs down",
    });
    if (result.isConfirmed) {
      try {
        const res = await fetch("http://localhost:5000/clientes/" + idCliente, {
          method: "DELETE",
        });
        if (res.ok) {
          alert("El cliente se ha eliminado correctamente.");
        } else {
          alert("No se pudo eliminar el cliente.");
        }
      } catch (error) {
        console.log(Error);
        alert("Error");
      }
    } 
  };
  return (
    <li class="cliente">
      <div class="info-cliente">
        <p class="nombre">
          {nombre} {apellido}{" "}
        </p>
        <p class="empresa"> Empresa: {empresa}</p>
        <p>email: {email}</p>
        <p>Telefono: {telefono}</p>
        {imagen && (
          <img
            src={`http://localhost:5000/${imagen}`}
            alt={`Foto de ${nombre} ${apellido}`}
            width={200}
          />
        )}
      </div>
      <div class="acciones">
        <Link to={`/clientes/editar/${_id}`} class="btn btn-azul">
          <i class="fas fa-pen-alt"></i>
          Editar Cliente
        </Link>
        <button type="button" class="btn btn-rojo btn-eliminar" on onClick={() => eliminarCliente (_id)}>
          <i class="fas fa-times"></i>
          Eliminar Cliente
        </button>
      </div>
    </li>
  );
};
export default Cliente;
