import { useState, useEffect } from 'react';

const initialUsers = [
  { id_usuario: '1', nombre: 'Administrador Sena', numero_documento: '123456789', correo: 'admin@senavicola.edu.co', roles: ['Administrador'], estado: 'ACTIVO' },
  { id_usuario: '2', nombre: 'Diego Operario', numero_documento: '987654321', correo: 'diego@senavicola.edu.co', roles: ['Operario'], estado: 'ACTIVO' },
  { id_usuario: '3', nombre: 'Juan Visor', numero_documento: '456789012', correo: 'juan@senavicola.edu.co', roles: ['Visitante'], estado: 'ACTIVO' },
  { id_usuario: '4', nombre: 'Maria Perez', numero_documento: '789123456', correo: 'maria@senavicola.edu.co', roles: ['Operario'], estado: 'INACTIVO' }
];

const initialRoles = [
  { id_rol: 'rol1', nombre: 'Administrador', descripcion: 'Acceso total a todos los módulos y configuraciones del sistema' },
  { id_rol: 'rol2', nombre: 'Operario', descripcion: 'Registro de lotes, clasificación de huevos e insumos' },
  { id_rol: 'rol3', nombre: 'Visitante', descripcion: 'Visualización y generación de reportes' }
];

const initialPermissions = [
  { id_permiso: 'p1', nombre: 'LOTES_VER', descripcion: 'Ver listado de lotes y detalles' },
  { id_permiso: 'p2', nombre: 'LOTES_CREAR', descripcion: 'Crear nuevos lotes' },
  { id_permiso: 'p3', nombre: 'LOTES_EDITAR', descripcion: 'Editar información de lotes' },
  { id_permiso: 'p4', nombre: 'HUEVOS_VER', descripcion: 'Ver inventario de huevos y dañados' },
  { id_permiso: 'p5', nombre: 'HUEVOS_CLASIFICAR', descripcion: 'Clasificar huevos y registrar dañados' },
  { id_permiso: 'p6', nombre: 'INSUMOS_VER', descripcion: 'Ver inventario de insumos' },
  { id_permiso: 'p7', nombre: 'INSUMOS_CREAR', descripcion: 'Registrar nuevos insumos' }
];

const initialBackups = [
  { id_backup: 'b1', fecha: '2026-08-01T08:00:00.000Z', nombre_archivo: 'senavicola_db_backup_20260801.sql', peso: '2.4 MB', estado: 'EXITOSO' },
  { id_backup: 'b2', fecha: '2026-07-15T08:00:00.000Z', nombre_archivo: 'senavicola_db_backup_20260715.sql', peso: '2.2 MB', estado: 'EXITOSO' },
  { id_backup: 'b3', fecha: '2026-07-01T08:00:00.000Z', nombre_archivo: 'senavicola_db_backup_20260701.sql', peso: '2.1 MB', estado: 'EXITOSO' }
];

export function useConfig() {
  const [users, setUsers] = useState(() => {
    const local = localStorage.getItem('senavicola_cfg_users');
    return local ? JSON.parse(local) : initialUsers;
  });

  const [roles, setRoles] = useState(() => {
    const local = localStorage.getItem('senavicola_cfg_roles');
    return local ? JSON.parse(local) : initialRoles;
  });

  const [permissions] = useState(initialPermissions);

  const [backups, setBackups] = useState(() => {
    const local = localStorage.getItem('senavicola_cfg_backups');
    return local ? JSON.parse(local) : initialBackups;
  });

  useEffect(() => {
    localStorage.setItem('senavicola_cfg_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('senavicola_cfg_roles', JSON.stringify(roles));
  }, [roles]);

  useEffect(() => {
    localStorage.setItem('senavicola_cfg_backups', JSON.stringify(backups));
  }, [backups]);

  // User CRUD
  const addUser = (userData) => {
    const newUser = {
      id_usuario: 'usr_' + Date.now(),
      nombre: userData.nombre,
      numero_documento: userData.numero_documento,
      correo: userData.correo,
      roles: [userData.rol],
      estado: 'ACTIVO'
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  const updateUser = (id, userData) => {
    setUsers(prev => prev.map(u => u.id_usuario === id ? {
      ...u,
      nombre: userData.nombre,
      numero_documento: userData.numero_documento,
      correo: userData.correo,
      roles: [userData.rol],
      estado: userData.estado || u.estado
    } : u));
  };

  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id_usuario !== id));
  };

  // Role CRUD
  const addRole = (roleData) => {
    const newRole = {
      id_rol: 'rol_' + Date.now(),
      nombre: roleData.nombre,
      descripcion: roleData.descripcion
    };
    setRoles(prev => [...prev, newRole]);
    return newRole;
  };

  const updateRole = (id, roleData) => {
    setRoles(prev => prev.map(r => r.id_rol === id ? {
      ...r,
      nombre: roleData.nombre,
      descripcion: roleData.descripcion
    } : r));
  };

  const deleteRole = (id) => {
    setRoles(prev => prev.filter(r => r.id_rol !== id));
  };

  // Backup operations
  const createBackup = () => {
    const newBackup = {
      id_backup: 'b_' + Date.now(),
      fecha: new Date().toISOString(),
      nombre_archivo: `senavicola_db_backup_${new Date().toISOString().slice(0, 10).replace(/-/g, '')}.sql`,
      peso: (Math.random() * 0.5 + 2.0).toFixed(1) + ' MB',
      estado: 'EXITOSO'
    };
    setBackups(prev => [newBackup, ...prev]);
    return newBackup;
  };

  const restoreBackup = (id) => {
    // Simulate restoration delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 1000);
    });
  };

  return {
    users,
    roles,
    permissions,
    backups,
    addUser,
    updateUser,
    deleteUser,
    addRole,
    updateRole,
    deleteRole,
    createBackup,
    restoreBackup
  };
}
