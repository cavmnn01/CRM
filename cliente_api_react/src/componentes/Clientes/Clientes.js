import React, { useContext, useEffect, useState } from "react";
import Cliente from "./Cliente";
import { Link, useNavigate } from "react-router-dom";
import { CRMContext, CRMProvider } from "../../context/crmContext.js";

const Clientes = () => {
  const [clientes, guardarClientes] = useState([]);
  const [auth, guardarAuth] = useContext(CRMContext);
  const navigate = useNavigate()

  const consultar_api = async () => {
    try {
      const respuesta = await fetch("http://localhost:5000/clientes");
      const datos = await respuesta.json();
      console.log(datos);
      guardarClientes(datos);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (auth.token != ""){
        consultar_api();
    } else {
        navigate("/login")
    }
  }, []);

  if (!auth.auth){
  }

  return (
    <>
      <h1>Clientes</h1>
      <Link to="/clientes/nuevo" className="btn btn-verde nvo-cliente">
        <i className="fas fa-plus-circle"></i>
        Nuevo Cliente
      </Link>
      <ul>
        {clientes.map((cliente) => (
          <Cliente key={cliente._id} cliente={cliente} />
        ))}
      </ul>
    </>
  );
};

export default Clientes;
