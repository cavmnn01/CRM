const express = require('express');
const cliente_controlador = require('../controladores/cliente_controlador');
const pedidos_controlador = require('../controladores/pedido_controlador');
const producto_controlador = require('../controladores/producto_controlador');
const usuario_controlador = require ('../controladores/usuario_controlador');
const router = express.Router();


module.exports = function () {

    router.get("/clientes", cliente_controlador.mostrar_clientes);
    router.get("/clientes/:idCliente", cliente_controlador.mostrar_cliente_por_id);
    router.post("/clientes", cliente_controlador.subirArchivo, cliente_controlador.nuevo_cliente);
    router.post("/clientes/:idCliente", cliente_controlador.subirArchivo, cliente_controlador.actualizar_cliente)
    router.delete("/clientes/:idCliente", cliente_controlador.eliminar_cliente)
    

    router.put("/clientes/:id", cliente_controlador.subirArchivo, cliente_controlador.actualizar_cliente);
    router.get('/pedidos', pedidos_controlador.mostrarPedidos);

    router.get("/productos", producto_controlador.mostrarProductos);
    router.post("/productos", producto_controlador.subirArchivo, producto_controlador.nuevo_producto);
    router.put("/productos/:idProducto", producto_controlador.subirArchivo, producto_controlador.actualizar_producto);
    router.delete("/productos/:idProducto", producto_controlador.eliminar_producto);

    // Generación de usuario

    router.post("/crear-usuario", usuario_controlador.registrarUsuario)
    router.post("/autenticar-usuario", usuario_controlador.autenticarUsuario)


    return router;
};
