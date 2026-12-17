const Usuarios = require("../models/Usuarios");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.registrarUsuario = async (req, res) => {
  const usuario = new Usuarios(req.body);
  usuario.password = await bcrypt.hash(req.body.password, 12);
  try {
    await usuario.save();
    res.json({ mensaje: "El usuario fue creado exitosamente!" });
  } catch (error) {
    res.json({ mensaje: "El usuario no se pudo crear." });
    console.log("Error", error);
  }
};

exports.autenticarUsuario = async (req, res, next) => {
  const { email, password } = req.body;
  const usuario = await Usuarios.findOne({ email });
  if (!usuario) {
    res.status(401).json({ mensaje: "El usuario no existe. " });
  } else {
    if (!bcrypt.compareSync(password, usuario.password)) {
      res.status(401).json({ mensaje: "Contraseña incorrecta. " });
    } else {
      const token = jwt.sign(
        {
          email: usuario.email,
          nombre: usuario.nombre,
          id: usuario._id,
        },
        "Llavesecreta",
        {
          expiresIn: "1h",
        },
      );
      res.json({token})
    }
  }
};
