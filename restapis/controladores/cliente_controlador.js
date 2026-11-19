const Clientes = require("../models/Clientes.js")
exports.mostrar_clientes = async (req, res, next) => {
    try {
        const clientes = await Clientes.find({})
        res.json(clientes)

    } catch (error) {
        console.log("error", error)
        next()
    }
}

exports.nuevo_cliente = async (req, res, next) => {
    const nuevocliente = new Clientes(req.body)
    try {
        await nuevocliente.save()
        res.json("Cliente agregado exitosamente :D")


    } catch (error) {
        console.log("error", error)
        next()
    }

}
