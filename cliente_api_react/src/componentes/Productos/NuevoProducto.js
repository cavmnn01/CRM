import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const NuevoProducto = () => {

    const [producto, guardarProductos] = useState({ nombre: '', precio: '' })

    const [archivo, guardarArchivos] = useState('')
    const navigate = useNavigate()

    const agregarProducto = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('nombre', producto.nombre)
        formData.append('precio', producto.precio)
        formData.append('imagen', archivo)

        try {
            const rest = await fetch('http://localhost:5000/productos', {
                method: 'POST',
                body: formData
            })
            const data = await rest.json()
            if (!rest.ok) {
                throw new Error(data.mensaje || 'No se pudo agregar el producto')
            }
            alert('Se agregó un nuevo producto')
            navigate('/productos')

        } catch (error) {
            console.log(error)
            alert(error.message || 'No se pudo agregar el producto')
        }
    }
    const leerDatos =(e) =>{
        guardarProductos({
            ...producto,
            [e.target.name]: e.target.value
        })
    }
    const leerArchivos = (e) =>{
        guardarArchivos(e.target.files[0])
    }

    return (
        <div>
            <h2>Nuevo Producto</h2>

            <form onSubmit={agregarProducto}>
                <legend>Llena todos los campos</legend>

                <div class="campo">
                    <label>Nombre:</label>
                    <input type="text" placeholder="Nombre Producto" name="nombre" onChange={leerDatos}/>
                </div>

                <div class="campo">
                    <label>Precio:</label>
                    <input type="number" name="precio" min="0.00" step="0.01" placeholder="Precio" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Imagen:</label>
                    <input type="file" name="imagen" onChange={leerArchivos}/>
                </div>

                <div class="enviar">
                    <input type="submit" class="btn btn-azul" value="Agregar Producto" />
                </div>
            </form>
        </div>
    )
}

export default NuevoProducto;