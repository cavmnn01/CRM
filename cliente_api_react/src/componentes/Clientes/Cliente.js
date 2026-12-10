import React from "react";
import { Link } from "react-router-dom";
const Cliente = ({cliente}) => {
    const {_id, nombre, apellido, telefono, empresa, email, imagen} = cliente
    return (
        <li class="cliente">
            <div class="info-cliente">
                <p class="nombre">{nombre} {apellido} </p>
                <p class="empresa"> Empresa: {empresa}</p>
                <p>email: {email}</p>
                <p>Telefono: {telefono}</p>
                {imagen && <img src={`http://localhost:5000/${imagen}`} alt={`Foto de ${nombre} ${apellido}`} width={200} />}
            </div>
            <div class="acciones">
                <Link to={`/clientes/editar/${_id}`} class="btn btn-azul">
                    <i class="fas fa-pen-alt"></i>
                    Editar Cliente
                </Link>
                <button type="button" class="btn btn-rojo btn-eliminar">
                    <i class="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div>
        </li>
    )
}
export default Cliente