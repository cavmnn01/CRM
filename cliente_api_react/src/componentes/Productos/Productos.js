import React, { useEffect, useState } from "react";
import Producto from "./Producto";

const Productos = () => {
    const [productos, guardarProductos] = useState([])

    const consultar_api = async () => {
        try {
            const respuesta = await fetch('http://localhost:5000/productos')
            const datos = await respuesta.json()
            console.log(datos)
            guardarProductos(datos)

        } catch (error) {
            console.log(error)

        }
    }

    useEffect(() => {
        consultar_api()
    }, [])


    return (
        <>

            <h1>Productos</h1>
            <ul>
                {productos.map(producto => (
                    <Producto producto = {producto} />
                ))}
            </ul>

        </>

    )
}

export default Productos