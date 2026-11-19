const express = require('express');
const cliente_controlador = require('../controladores/cliente_controlador');
const pedidos_controlador = require('../controladores/pedido_controlador');
const producto_controlador = require('../controladores/producto_controlador');
const router = express.Router();

module.exports = function () {

    router.get("/clientes", cliente_controlador.mostrar_clientes);
    router.post("/clientes", cliente_controlador.nuevo_cliente);
    router.get('/pedidos', pedidos_controlador.mostrarPedidos);
    router.get("/productos", producto_controlador.mostrarProductos);

    return router;
};
