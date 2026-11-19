import React from "react";
const Cliente = ({cliente}) => {
    const {_id, nombre, apellido, telefono, empresa, email} = cliente
    return (
        <li class="cliente">
            <div class="info-cliente">
                <p class="nombre">{nombre} {apellido} </p>
                <p class="empresa"> Empresa: {empresa}</p>
                <p>email: {email}</p>
                <p>Telefono: {telefono}</p>
            </div>
            <div class="acciones">
                <a href="#" class="btn btn-azul">
                    <i class="fas fa-pen-alt"></i>
                    Editar Cliente
                </a>
                <button type="button" class="btn btn-rojo btn-eliminar">
                    <i class="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div>
        </li>
    )
}
export default Cliente