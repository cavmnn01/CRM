import React from "react";
import Swal from "sweetalert2";

const Producto = ({ producto, onEliminar }) => {
    const { _id, nombre, precio, imagen } = producto;

    const eliminarProducto = async (idProducto) => {
        const result = await Swal.fire({
            title: "<strong>HTML <u>¿Estás seguro?</u></strong>",
            icon: "info",
            html: "Un producto eliminado no se puede recuperar.",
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
                const res = await fetch("http://localhost:5000/productos/" + idProducto, {
                    method: "DELETE",
                });
                if (res.ok) {
                    onEliminar(idProducto);
                    await Swal.fire("Eliminado", "El producto se ha eliminado correctamente.", "success");
                } else {
                    alert("No se pudo eliminar el producto.");
                }
            } catch (error) {
                console.log(error);
                alert("Error");
            }
        }
    };

    return (
        <li className="producto">
            <div className="info-producto">
                <p className="nombre">{nombre}</p>
                <p className="precio">Precio: {precio}</p>
                {
                    imagen ?
                    (<img src = {
                        `http://localhost:5000/${imagen}`
                    } width={200}></img>)
                    : null
                }
            </div>
            
            <div className="acciones">
                <a href="#" className="btn btn-azul">
                    <i className="fas fa-pen-alt"></i>
                    Editar Producto
                </a>
                <button type="button" className="btn btn-rojo btn-eliminar" onClick={() => eliminarProducto(_id)}>
                    <i className="fas fa-times"></i>
                    Eliminar Producto
                </button>
            </div>
        </li>
    );
};

export default Producto;
