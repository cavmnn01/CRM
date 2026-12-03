import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const NuevoCliente = () => {
    const [cliente, guardarCliente] = useState({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        empresa: ''
    })
    const [archivo, guardarArchivo] = useState(null)
    const navigate = useNavigate()

    const agregarCliente = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        Object.entries(cliente).forEach(([campo, valor]) => {
            formData.append(campo, valor)
        })
        if (archivo) {
            formData.append('imagen', archivo)
        }

        try {
            const respuesta = await fetch('http://localhost:5000/clientes', {
                method: 'POST',
                body: formData
            })
            const datos = await respuesta.json()
            if (!respuesta.ok) {
                throw new Error(datos.mensaje || 'No se pudo agregar el cliente')
            }
            alert('Se agregó un nuevo cliente')
            navigate('/')
        } catch (error) {
            console.log(error)
            alert(error.message || 'No se pudo agregar el cliente')
        }
    }

    const leerDatos = (e) => {
        guardarCliente({
            ...cliente,
            [e.target.name]: e.target.value
        })
    }

    const leerArchivo = (e) => {
        guardarArchivo(e.target.files[0] || null)
    }

    return (
        <div>
            <h2>Nuevo Cliente</h2>

            <form onSubmit={agregarCliente}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label htmlFor="nombre">Nombre:</label>
                    <input id="nombre" type="text" placeholder="Nombre" name="nombre" value={cliente.nombre} onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label htmlFor="apellido">Apellido:</label>
                    <input id="apellido" type="text" placeholder="Apellido" name="apellido" value={cliente.apellido} onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label htmlFor="email">Email:</label>
                    <input id="email" type="email" placeholder="Email" name="email" value={cliente.email} onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label htmlFor="telefono">Teléfono:</label>
                    <input id="telefono" type="tel" placeholder="Teléfono" name="telefono" value={cliente.telefono} onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label htmlFor="empresa">Empresa:</label>
                    <input id="empresa" type="text" placeholder="Empresa" name="empresa" value={cliente.empresa} onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label htmlFor="imagen">Imagen:</label>
                    <input id="imagen" type="file" name="imagen" accept="image/jpeg,image/png,image/webp" onChange={leerArchivo} />
                </div>

                <div className="enviar">
                    <input type="submit" className="btn btn-azul" value="Agregar Cliente" />
                </div>
            </form>
        </div>
    )
}

export default NuevoCliente;