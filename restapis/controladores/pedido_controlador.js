const Pedidos = require('../models/Pedidos');

exports.mostrarPedidos = async (req, res, next) => {
    try {
        const pedidos = await Pedidos.find({})
            .populate('cliente')
            .populate({
                path: 'pedido.producto',
                model: 'Productos'
            });
        res.json(pedidos);
    } catch (error) {
        console.log(error);
        next();
    }
};
