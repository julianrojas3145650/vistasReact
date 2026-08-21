import React, { useState, useEffect, createContext, useContext } from 'react';

const AuthContext = createContext(null);

export const mockUsers = {
  admin: {
    id_usuario: '1',
    nombre: 'Administrador Sena',
    numero_documento: '123456789',
    roles: ['Administrador'],
    permissions: [
      'LOTES_VER', 'LOTES_CREAR', 'LOTES_EDITAR',
      'GALPONES_VER', 'GALPONES_CREAR', 'GALPONES_EDITAR', 'GALPONES_ELIMINAR',
      'RAZAS_VER', 'HUEVOS_VER', 'HUEVOS_CLASIFICAR',
      'INSUMOS_VER', 'INSUMOS_CREAR', 'INSUMOS_EDITAR', 'INSUMOS_ELIMINAR',
      'REPORTES_VER', 'CONFIGURACION_VER', 'USUARIOS_VER', 'ROLES_VER', 'PERMISOS_VER', 'BACKUP_VER'
    ]
  },
  operator: {
    id_usuario: '2',
    nombre: 'Diego Operario',
    numero_documento: '987654321',
    roles: ['Operario'],
    permissions: [
      'LOTES_VER', 'GALPONES_VER', 'HUEVOS_VER', 'HUEVOS_CLASIFICAR',
      'INSUMOS_VER', 'INSUMOS_CREAR'
    ]
  },
  guest: {
    id_usuario: 'guest',
    nombre: 'Visitante Invitado',
    numero_documento: '456789012',
    roles: ['Visitante'],
    permissions: [
      'LOTES_VER', 'GALPONES_VER', 'HUEVOS_VER', 'INSUMOS_VER'
    ]
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('senavicola_user');
    if (!raw) return mockUsers.admin; // Default to admin for easier testing
    try { return JSON.parse(raw); } catch { return mockUsers.admin; }
  });

  const login = (roleType) => {
    const selectedUser = mockUsers[roleType] || mockUsers.guest;
    localStorage.setItem('senavicola_user', JSON.stringify(selectedUser));
    localStorage.setItem('senavicola_token', 'mock_token_' + selectedUser.id_usuario);
    setUser(selectedUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('senavicola_user');
    localStorage.removeItem('senavicola_token');
    setUser(null);
  };

  const hasPermission = (permissionName) => {
    if (!user) return false;
    if (user.roles.includes('Administrador')) return true;
    return (user.permissions || []).includes(permissionName);
  };

  const isVisitor = () => {
    if (!user) return true;
    return user.roles.some(r => r.toLowerCase().includes('visitante')) || user.id_usuario === 'guest';
  };

  const canWrite = () => {
    return !isVisitor();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission, isVisitor, canWrite }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
