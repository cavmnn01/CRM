import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CRMContext } from "../../context/crmContext.js";

const Header = () => {
    const [auth] = useContext(CRMContext);

    return(
       <header className="barra">
            <div className="contenedor contenido-barra">
                <h1>CRM - Administrador de Clientes</h1>
                {!auth.auth && (
                    <nav className="accesos-usuario">
                        <Link to="/login">Iniciar sesión</Link>
                        <Link to="/register">Registrarse</Link>
                    </nav>
                )}
            </div>
        </header>
    )
}
export default Header 