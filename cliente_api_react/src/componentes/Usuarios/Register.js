import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);
    const navigate = useNavigate();

    const registrarUsuario = async (event) => {
        event.preventDefault();
        setMensaje('');
        setCargando(true);

        try {
            const respuesta = await fetch('http://localhost:5000/crear-usuario', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, email, password }),
            });
            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.mensaje?.includes('exitosamente')) {
                throw new Error(resultado.mensaje || 'No fue posible crear la cuenta.');
            }

            navigate('/login', { state: { mensaje: 'Cuenta creada. Ya puedes iniciar sesión.' } });
        } catch (errorRegistro) {
            setMensaje(errorRegistro.message || 'No se pudo conectar con el servidor.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <section>
            <h2>Crear cuenta</h2>
            <form onSubmit={registrarUsuario}>
                <legend>Ingresa tus datos</legend>
                {mensaje && <p role="alert">{mensaje}</p>}
                <div className="campo">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                        id="nombre"
                        type="text"
                        autoComplete="name"
                        value={nombre}
                        onChange={(event) => setNombre(event.target.value)}
                        required
                    />
                </div>
                <div className="campo">
                    <label htmlFor="email">Correo</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </div>
                <div className="campo">
                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>
                <div className="enviar">
                    <button className="btn btn-azul" type="submit" disabled={cargando}>
                        {cargando ? 'Creando cuenta...' : 'Registrarse'}
                    </button>
                </div>
                <p>¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link></p>
            </form>
        </section>
    );
};

export default Register;