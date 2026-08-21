import { useState, useEffect } from 'react';

const initialCategories = [
  { id_categoria_insumo: 'c1', nombre_categoria: 'Alimentos' },
  { id_categoria_insumo: 'c2', nombre_categoria: 'Herramientas' },
  { id_categoria_insumo: 'c3', nombre_categoria: 'Medicamentos' },
  { id_categoria_insumo: 'c4', nombre_categoria: 'Limpieza' },
  { id_categoria_insumo: 'c5', nombre_categoria: 'Otros' }
];

const initialUnits = [
  { id_unidad_medida: 'u1', nombre: 'Kilogramos', abreviatura: 'kg' },
  { id_unidad_medida: 'u2', nombre: 'Unidades', abreviatura: 'ud' },
  { id_unidad_medida: 'u3', nombre: 'Litros', abreviatura: 'L' },
  { id_unidad_medida: 'u4', nombre: 'Gramos', abreviatura: 'g' }
];

const initialSupplies = [
  {
    id_insumo: 's1',
    nombre: 'Maíz Molido Purina',
    cantidad: 450.00,
    categoria: initialCategories[0], // Alimentos
    unidadMedida: initialUnits[0], // kg
    stockMinimo: 100.00,
    fecha: '2026-07-20T08:00:00Z',
    proveedor: 'Purina S.A.',
    precioUnitario: 1200,
    llamarUsuario: { usuario: { nombre: 'Diego', apellido: 'Gómez' } }
  },
  {
    id_insumo: 's2',
    nombre: 'Bebederos Automáticos Plásticos',
    cantidad: 15.00,
    categoria: initialCategories[1], // Herramientas
    unidadMedida: initialUnits[1], // ud
    stockMinimo: 5.00,
    fecha: '2026-07-15T09:00:00Z',
    proveedor: 'AvicolaEquipos Ltda',
    precioUnitario: 15000,
    llamarUsuario: { usuario: { nombre: 'Administrador', apellido: 'Sena' } }
  },
  {
    id_insumo: 's3',
    nombre: 'Complejo B Vitamínico',
    cantidad: 8.50,
    categoria: initialCategories[2], // Medicamentos
    unidadMedida: initialUnits[2], // L
    stockMinimo: 2.00,
    fecha: '2026-07-28T10:30:00Z',
    proveedor: 'FarmaVet Colombia',
    precioUnitario: 45000,
    llamarUsuario: { usuario: { nombre: 'Diego', apellido: 'Gómez' } }
  },
  {
    id_insumo: 's4',
    nombre: 'Desinfectante de Galpones Yodo',
    cantidad: 30.00,
    categoria: initialCategories[3], // Limpieza
    unidadMedida: initialUnits[2], // L
    stockMinimo: 10.00,
    fecha: '2026-07-10T14:00:00Z',
    proveedor: 'QuimiAvícola SAS',
    precioUnitario: 8500,
    llamarUsuario: { usuario: { nombre: 'Administrador', apellido: 'Sena' } }
  }
];

const initialHistory = [
  { id_historial_insumo: 'sh1', fecha: '2026-07-20T08:00:00Z', insumo: { nombre: 'Maíz Molido Purina' }, accion: { nombre: 'ENTRADA' }, cantidad: 500, usuario: 'Administrador Sena', descripcion: 'Ingreso inicial de lote de alimentos' },
  { id_historial_insumo: 'sh2', fecha: '2026-07-22T10:00:00Z', insumo: { nombre: 'Maíz Molido Purina' }, accion: { nombre: 'SALIDA' }, cantidad: 50, usuario: 'Diego Operario', descripcion: 'Consumo diario Galpón A' },
  { id_historial_insumo: 'sh3', fecha: '2026-07-15T09:00:00Z', insumo: { nombre: 'Bebederos Automáticos Plásticos' }, accion: { nombre: 'ENTRADA' }, cantidad: 15, usuario: 'Administrador Sena', descripcion: 'Compra de equipamiento' },
  { id_historial_insumo: 'sh4', fecha: '2026-07-28T10:30:00Z', insumo: { nombre: 'Complejo B Vitamínico' }, accion: { nombre: 'ENTRADA' }, cantidad: 8.5, usuario: 'Diego Operario', descripcion: 'Ingreso de vacunas' }
];

export function useSupplies() {
  const [categories] = useState(initialCategories);
  const [units] = useState(initialUnits);

  const [supplies, setSupplies] = useState(() => {
    const local = localStorage.getItem('senavicola_supplies');
    return local ? JSON.parse(local) : initialSupplies;
  });

  const [historyItems, setHistoryItems] = useState(() => {
    const local = localStorage.getItem('senavicola_supplies_history');
    return local ? JSON.parse(local) : initialHistory;
  });

  useEffect(() => {
    localStorage.setItem('senavicola_supplies', JSON.stringify(supplies));
  }, [supplies]);

  useEffect(() => {
    localStorage.setItem('senavicola_supplies_history', JSON.stringify(historyItems));
  }, [historyItems]);

  // Totals for Stats
  const totalAlimento = () => {
    return supplies
      .filter(s => s.categoria?.nombre_categoria.toLowerCase().includes('alimento'))
      .reduce((sum, s) => sum + Number(s.cantidad), 0);
  };

  const totalHerramientas = () => {
    return supplies
      .filter(s => s.categoria?.nombre_categoria.toLowerCase().includes('herramienta'))
      .reduce((sum, s) => sum + Number(s.cantidad), 0);
  };

  const totalMedicamentos = () => {
    return supplies
      .filter(s => s.categoria?.nombre_categoria.toLowerCase().includes('medicamento'))
      .reduce((sum, s) => sum + Number(s.cantidad), 0);
  };

  // Supply CRUD
  const addSupply = (supplyData, currentUser) => {
    const category = categories.find(c => c.id_categoria_insumo === supplyData.id_categoria);
    const unit = units.find(u => u.id_unidad_medida === supplyData.id_unidad_medida);

    const newSupply = {
      id_insumo: 's_' + Date.now(),
      nombre: supplyData.nombre,
      cantidad: Number(supplyData.cantidad),
      categoria: category || initialCategories[4],
      unidadMedida: unit || initialUnits[1],
      stockMinimo: Number(supplyData.stockMinimo),
      fecha: new Date(supplyData.fecha).toISOString(),
      proveedor: supplyData.proveedor || '',
      precioUnitario: Number(supplyData.precioUnitario),
      llamarUsuario: { usuario: { nombre: currentUser?.nombre || 'Administrador', apellido: 'Sena' } }
    };

    setSupplies(prev => [...prev, newSupply]);

    // Record in history
    const histItem = {
      id_historial_insumo: 'sh_' + Date.now(),
      fecha: new Date().toISOString(),
      insumo: { nombre: supplyData.nombre },
      accion: { nombre: 'ENTRADA' },
      cantidad: Number(supplyData.cantidad),
      usuario: currentUser?.nombre || 'Administrador Sena',
      descripcion: 'Registro inicial de insumo'
    };
    setHistoryItems(prev => [histItem, ...prev]);

    return newSupply;
  };

  const updateSupply = (id, supplyData, currentUser) => {
    const category = categories.find(c => c.id_categoria_insumo === supplyData.id_categoria);
    const unit = units.find(u => u.id_unidad_medida === supplyData.id_unidad_medida);

    setSupplies(prev => prev.map(s => {
      if (s.id_insumo === id) {
        const qtyDiff = Number(supplyData.cantidad) - s.cantidad;
        if (qtyDiff !== 0) {
          // Record adjustment in history
          const histItem = {
            id_historial_insumo: 'sh_' + Date.now(),
            fecha: new Date().toISOString(),
            insumo: { nombre: supplyData.nombre },
            accion: { nombre: 'AJUSTE' },
            cantidad: Math.abs(qtyDiff),
            usuario: currentUser?.nombre || 'Administrador Sena',
            descripcion: `Ajuste manual de stock (Diferencia: ${qtyDiff > 0 ? '+' : ''}${qtyDiff})`
          };
          setHistoryItems(prevHist => [histItem, ...prevHist]);
        }

        return {
          ...s,
          nombre: supplyData.nombre,
          cantidad: Number(supplyData.cantidad),
          categoria: category || s.categoria,
          unidadMedida: unit || s.unidadMedida,
          stockMinimo: Number(supplyData.stockMinimo),
          fecha: new Date(supplyData.fecha).toISOString(),
          proveedor: supplyData.proveedor || '',
          precioUnitario: Number(supplyData.precioUnitario)
        };
      }
      return s;
    }));
  };

  const deleteSupply = (id) => {
    const supply = supplies.find(s => s.id_insumo === id);
    if (!supply) return;

    setSupplies(prev => prev.filter(s => s.id_insumo !== id));

    // Record in history
    const histItem = {
      id_historial_insumo: 'sh_del_' + Date.now(),
      fecha: new Date().toISOString(),
      insumo: { nombre: supply.nombre },
      accion: { nombre: 'SALIDA' },
      cantidad: supply.cantidad,
      usuario: 'Administrador Sena',
      descripcion: 'Insumo eliminado del sistema'
    };
    setHistoryItems(prev => [histItem, ...prev]);
  };

  const reabastecerSupply = (id, count, reason, currentUser) => {
    const qty = Number(count);
    let supplyName = '';

    setSupplies(prev => prev.map(s => {
      if (s.id_insumo === id) {
        supplyName = s.nombre;
        return {
          ...s,
          cantidad: s.cantidad + qty
        };
      }
      return s;
    }));

    // Record in history
    const histItem = {
      id_historial_insumo: 'sh_re_' + Date.now(),
      fecha: new Date().toISOString(),
      insumo: { nombre: supplyName },
      accion: { nombre: 'ENTRADA' },
      cantidad: qty,
      usuario: currentUser?.nombre || 'Administrador Sena',
      descripcion: reason || 'Reabastecimiento de stock'
    };
    setHistoryItems(prev => [histItem, ...prev]);
  };

  return {
    categories,
    units,
    supplies,
    historyItems,
    totalAlimento,
    totalHerramientas,
    totalMedicamentos,
    addSupply,
    updateSupply,
    deleteSupply,
    reabastecerSupply
  };
}
