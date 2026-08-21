import React, { useState } from 'react';
import { useConfig } from '../../hooks/useConfig';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, Plus, Edit2, Trash2, Shield, X, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function UsersConfig() {
  const { users, addUser, updateUser, deleteUser } = useConfig();
  const { canWrite } = useAuth();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Form States
  const [name, setName] = useState('');
  const [doc, setDoc] = useState('');
  const [email, setEmail] = useState('');
  const [rol, setRol] = useState('Operario');
  const [status, setStatus] = useState('ACTIVO');

  const handleOpenModal = (usr = null) => {
    if (usr) {
      setSelectedUser(usr);
      setName(usr.nombre);
      setDoc(usr.numero_documento);
      setEmail(usr.correo);
      setRol(usr.roles?.[0] || 'Operario');
      setStatus(usr.estado);
    } else {
      setSelectedUser(null);
      setName('');
      setDoc('');
      setEmail('');
      setRol('Operario');
      setStatus('ACTIVO');
    }
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Visitantes no pueden modificar datos.');

    const data = { nombre: name, numero_documento: doc, correo: email, rol, estado: status };

    if (selectedUser) {
      updateUser(selectedUser.id_usuario, data);
    } else {
      addUser(data);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between">
        <div className="flex items-center gap-3">
          <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Usuarios</h2>
            <p className="text-slate-500 text-xs mt-0.5">Gestión de credenciales, roles y accesos del personal avícola</p>
          </div>
        </div>

        {canWrite() && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-4 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl shadow-md font-semibold text-xs transition-all"
          >
            <Plus className="w-4 h-4" /> Registrar Usuario
          </button>
        )}
      </div>

      {/* Users Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Nombre Completo</th>
              <th className="px-6 py-4">Documento</th>
              <th className="px-6 py-4">Correo Electrónico</th>
              <th className="px-6 py-4">Rol Asignado</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {users.map((usr) => (
              <tr key={usr.id_usuario} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-semibold text-slate-800 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <User className="w-4 h-4" />
                  </div>
                  {usr.nombre}
                </td>
                <td className="px-6 py-4">{usr.numero_documento}</td>
                <td className="px-6 py-4 font-mono text-xs text-slate-500">{usr.correo}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-xs">
                    {usr.roles?.join(', ')}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${usr.estado === 'ACTIVO' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {usr.estado}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  {canWrite() ? (
                    <div className="flex justify-center items-center gap-1.5">
                      <button 
                        onClick={() => handleOpenModal(usr)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          if(confirm('¿Eliminar a este usuario del sistema?')) deleteUser(usr.id_usuario);
                        }}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-slate-400 text-xs">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal User */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-base font-bold">{selectedUser ? 'Editar Usuario' : 'Registrar Nuevo Usuario'}</h3>
                <button onClick={() => setModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre Completo</label>
                  <input 
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                    placeholder="Diego Gómez"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Cédula / Documento</label>
                    <input 
                      type="text" required value={doc} onChange={(e) => setDoc(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                      placeholder="1098..."
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Correo Electrónico</label>
                    <input 
                      type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                      placeholder="correo@senavicola.edu.co"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Rol</label>
                    <select 
                      value={rol} onChange={(e) => setRol(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm bg-white"
                    >
                      <option value="Administrador">Administrador</option>
                      <option value="Operario">Operario</option>
                      <option value="Visitante">Visitante</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Estado</label>
                    <select 
                      value={status} onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm bg-white"
                    >
                      <option value="ACTIVO">ACTIVO</option>
                      <option value="INACTIVO">INACTIVO</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" onClick={() => setModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold"
                  >
                    Guardar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
