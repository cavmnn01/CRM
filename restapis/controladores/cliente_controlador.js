const Clientes = require("../models/Clientes.js");
const multer = require("multer");
const shortid = require("shortid");
const path = require("path");

const configurationMulter = {
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(__dirname, "../uploads"));
    },
    filename: function (req, file, cb) {
      const extension = file.mimetype.split("/")[1];
      cb(null, `${shortid.generate()}.${extension}`);
    },
  }),
  fileFilter(req, file, cb) {
    if (
      file.mimetype == "image/jpeg" ||
      file.mimetype == "image/png" ||
      file.mimetype == "image/webp"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Formato no válido"));
    }
  },
};

const upload = multer(configurationMulter).single("imagen");

exports.subirArchivo = (req, res, next) => {
  upload(req, res, function (error) {
    if (error) {
      return res.status(400).json({ mensaje: error.message });
    }
    return next();
  });
};

exports.mostrar_clientes = async (req, res, next) => {
  try {
    const clientes = await Clientes.find({});
    res.json(clientes);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ mensaje: "No se pudieron consultar los clientes" });
  }
};

exports.mostrar_cliente_por_id = async (req, res, next) => {
  const cliente = await Clientes.findById(req.params.idCliente);
  if (!cliente) {
    res.json({
      mensaje: "Este cliente no existe."
    });
  }

  res.json(cliente);
};

exports.nuevo_cliente = async (req, res, next) => {
  const nuevocliente = new Clientes(req.body);
  try {
    if (req.file) {
      nuevocliente.imagen = req.file.filename;
    }
    await nuevocliente.save();
    res.status(201).json(nuevocliente);
  } catch (error) {
    console.log("error", error);
    const status = error.code === 11000 ? 409 : 400;
    res.status(status).json({ mensaje: error.message });
  }
};

exports.actualizar_cliente = async (req, res, next) => {
  try {
    const cliente_anterior = await Clientes.findById(req.params.id);
    if (!cliente_anterior) {
      return res.status(404).json({ mensaje: "Cliente no encontrado" });
    }

    let nuevo_cliente = req.body;
    if (req.file) {
      nuevo_cliente.imagen = req.file.filename;
    } else {
      nuevo_cliente.imagen = cliente_anterior.imagen;
    }

    const cliente = await Clientes.findOneAndUpdate(
      { _id: req.params.id },
      nuevo_cliente,
      { returnDocument: "after" },
    );
    res.json(cliente);
  } catch (error) {
    console.log("error", error);
    next(error);
  }
};

exports.eliminar_cliente = async (req, res, next) => {
    try {
        await  Clientes.findOneAndDelete({
            _id: req.params.idCliente
        })
        res.json({
            mensaje: "el cliente ha sido elimnado"
        })
        
    } catch (error) {
        console.log("error", error);
        next(error);
        
    }
}