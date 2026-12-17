import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CRMContext } from '../../context/crmContext';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const [, guardarAuth] = useContext(CRMContext);
    const navigate = useNavigate();

    const autenticarUsuario = async (event) => {
        event.preventDefault();
        setError('');
        setCargando(true);

        try {
            const respuesta = await fetch('http://localhost:5000/autenticar-usuario', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.mensaje || 'No fue posible iniciar sesión.');
            }

            onLogin(resultado.token);
            guardarAuth({
                token: resultado.token,
                auth: true
            });
            navigate('/');
        } catch (errorAutenticacion) {
            setError(errorAutenticacion.message || 'No se pudo conectar con el servidor.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <section>
            <h2>Iniciar sesión</h2>
            <form onSubmit={autenticarUsuario}>
                <legend>Ingresa tus credenciales</legend>
                {error && <p role="alert">{error}</p>}
                <div className="campo">
                    <label htmlFor="email">Correo</label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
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
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>
                <div className="enviar">
                    <button className="btn btn-azul" type="submit" disabled={cargando}>
                        {cargando ? 'Ingresando...' : 'Iniciar sesión'}
                    </button>
                </div>
            </form>
        </section>
    );
};

export default Login;