import React, { useContext } from 'react';
import './App.css';
import Header from './componentes/layout/Header';
import Navegacion from './componentes/layout/Navegacion.js'
import { Navigate, Route, Routes } from 'react-router-dom'
import Clientes from './componentes/Clientes/Clientes.js'
import Pedidos from './componentes/Pedidos/Pedidos.js'
import Productos from './componentes/Productos/Productos.js'
import NuevoProducto from './componentes/Productos/NuevoProducto.js'
import NuevoCliente from './componentes/Clientes/NuevoCliente.js'
import EditarCliente from './componentes/Clientes/EditarClientes.js';
import Login from './componentes/Usuarios/Login.js';
import Register from './componentes/Usuarios/Register.js';
import { CRMContext, CRMProvider } from './context/crmContext.js';


function AppContenido() {
  const [auth, guardarAuth] = useContext(CRMContext);

  return (
    <div>
      <CRMProvider value= {[auth, guardarAuth]}>
        <Header />
        <div className='grid contenedor contenido-principal'>
          <Navegacion />
          <main className='caja-contenido col-9'>
            <Routes>
              <Route path='/login' element={auth.auth ? <Navigate to='/' replace /> : <Login onLogin={(token) => guardarAuth({ token, auth: true })} />} />
              <Route path='/register' element={auth.auth ? <Navigate to='/' replace /> : <Register />} />
              <Route path='/' element={<Clientes />} />
              <Route path='/clientes/nuevo' element={<NuevoCliente />} />
              <Route path='/pedidos' element={<Pedidos />} />
              <Route path='/productos' element={<Productos />} />
              <Route path='/productos/nuevo' element={<NuevoProducto />} />
              <Route path='/clientes/editar/:id' element={<EditarCliente />} />
              <Route path='*' element={<Navigate to='/' replace />} />
            </Routes>
          </main>

          

        </div>
      </CRMProvider>
    </div>

  );
}

function App() {
  return (
    <CRMProvider>
      <AppContenido />
    </CRMProvider>
  );
}

export default App;


