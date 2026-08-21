import { useState, useEffect } from 'react';

const initialEggTypes = [
  { id_tipo: 't1', tipo: 'Jumbo' },
  { id_tipo: 't2', tipo: 'AAA' },
  { id_tipo: 't3', tipo: 'AA' },
  { id_tipo: 't4', tipo: 'A' },
  { id_tipo: 't5', tipo: 'B' },
  { id_tipo: 't6', tipo: 'C' }
];

const initialInventory = [
  {
    id_inventario_huevo: 'i1',
    tipo_huevo: initialEggTypes[1], // AAA
    cantidad: 1500,
    peso_promedio: 68.5,
    lote: { id_lote: 'l1', nombre: 'Lote Lohmann 2026-A', ubicacion: [{ galpon: { nombre: 'Galpón de Crianza A' } }] },
    produccion: { produccionFecha: '2026-08-03T10:00:00Z' }
  },
  {
    id_inventario_huevo: 'i2',
    tipo_huevo: initialEggTypes[2], // AA
    cantidad: 2400,
    peso_promedio: 58.2,
    lote: { id_lote: 'l2', nombre: 'Lote Hy-Line 2026-B', ubicacion: [{ galpon: { nombre: 'Galpón de Producción B' } }] },
    produccion: { produccionFecha: '2026-08-03T11:15:00Z' }
  },
  {
    id_inventario_huevo: 'i3',
    tipo_huevo: initialEggTypes[0], // Jumbo
    cantidad: 800,
    peso_promedio: 75.0,
    lote: { id_lote: 'l1', nombre: 'Lote Lohmann 2026-A', ubicacion: [{ galpon: { nombre: 'Galpón de Crianza A' } }] },
    produccion: { produccionFecha: '2026-08-02T09:00:00Z' }
  },
  {
    id_inventario_huevo: 'i4',
    tipo_huevo: initialEggTypes[3], // A
    cantidad: 1200,
    peso_promedio: 48.7,
    lote: { id_lote: 'l4', nombre: 'Lote Isa 2026-C', ubicacion: [{ galpon: { nombre: 'Galpón Auxiliar D' } }] },
    produccion: { produccionFecha: '2026-08-02T14:20:00Z' }
  }
];

const initialDamaged = [
  {
    registeredAt: '2026-08-03T12:00:00Z',
    inventario: {
      lote: { nombre: 'Lote Lohmann 2026-A' },
      tipo_huevo: initialEggTypes[1] // AAA
    },
    cantidad: 12,
    razon: 'Rotos en banda transportadora'
  },
  {
    registeredAt: '2026-08-02T15:30:00Z',
    inventario: {
      lote: { nombre: 'Lote Hy-Line 2026-B' },
      tipo_huevo: initialEggTypes[2] // AA
    },
    cantidad: 8,
    razon: 'Fisuras al clasificar'
  }
];

const initialHistory = [
  { id_produccion_huevo: 'ph1', produccionFecha: '2026-08-03T10:00:00Z', lote: { nombre: 'Lote Lohmann 2026-A' }, tipo_huevo: initialEggTypes[1], cantidady: 1500 },
  { id_produccion_huevo: 'ph2', produccionFecha: '2026-08-03T11:15:00Z', lote: { nombre: 'Lote Hy-Line 2026-B' }, tipo_huevo: initialEggTypes[2], cantidady: 2400 },
  { id_produccion_huevo: 'ph3', produccionFecha: '2026-08-02T09:00:00Z', lote: { nombre: 'Lote Lohmann 2026-A' }, tipo_huevo: initialEggTypes[0], cantidady: 800 },
  { id_produccion_huevo: 'ph4', produccionFecha: '2026-08-02T14:20:00Z', lote: { nombre: 'Lote Isa 2026-C' }, tipo_huevo: initialEggTypes[3], cantidady: 1200 }
];

export function useEggs() {
  const [eggTypes] = useState(initialEggTypes);
  
  const [inventory, setInventory] = useState(() => {
    const local = localStorage.getItem('senavicola_eggs_inventory');
    return local ? JSON.parse(local) : initialInventory;
  });

  const [damagedItems, setDamagedItems] = useState(() => {
    const local = localStorage.getItem('senavicola_eggs_damaged');
    return local ? JSON.parse(local) : initialDamaged;
  });

  const [historyItems, setHistoryItems] = useState(() => {
    const local = localStorage.getItem('senavicola_eggs_history');
    return local ? JSON.parse(local) : initialHistory;
  });

  useEffect(() => {
    localStorage.setItem('senavicola_eggs_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('senavicola_eggs_damaged', JSON.stringify(damagedItems));
  }, [damagedItems]);

  useEffect(() => {
    localStorage.setItem('senavicola_eggs_history', JSON.stringify(historyItems));
  }, [historyItems]);

  // Total eggs registered today
  const totalToday = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    return historyItems
      .filter(item => item.produccionFecha.startsWith(todayStr))
      .reduce((sum, item) => sum + item.cantidady, 0);
  };

  const getCountByType = (typeId) => {
    return inventory
      .filter(item => item.tipo_huevo?.id_tipo === typeId)
      .reduce((sum, item) => sum + item.cantidad, 0);
  };

  // Manual Classification
  const classifyEggsManual = (loteId, tipoHuevoId, cantidad, flocksList) => {
    const selectedLote = flocksList.find(f => f.id_lote === loteId);
    const selectedType = eggTypes.find(t => t.id_tipo === tipoHuevoId);
    if (!selectedLote || !selectedType) return false;

    const qty = Number(cantidad);

    // Add to inventory
    const newInvItem = {
      id_inventario_huevo: 'i_' + Date.now(),
      tipo_huevo: selectedType,
      cantidad: qty,
      peso_promedio: selectedType.tipo === 'Jumbo' ? 74.2 
                    : selectedType.tipo === 'AAA' ? 66.8 
                    : selectedType.tipo === 'AA' ? 57.5 
                    : selectedType.tipo === 'A' ? 47.3 
                    : selectedType.tipo === 'B' ? 38.1 : 31.2,
      lote: { 
        id_lote: selectedLote.id_lote, 
        nombre: selectedLote.nombre,
        ubicacion: selectedLote.ubicacion
      },
      produccion: { produccionFecha: new Date().toISOString() }
    };

    setInventory(prev => [newInvItem, ...prev]);

    // Add to history
    const newHistoryItem = {
      id_produccion_huevo: 'ph_' + Date.now(),
      produccionFecha: new Date().toISOString(),
      lote: { nombre: selectedLote.nombre },
      tipo_huevo: selectedType,
      cantidady: qty
    };

    setHistoryItems(prev => [newHistoryItem, ...prev]);
    return true;
  };

  // Automatic Classification Simulation
  const simulateAutoClassification = (loteId, flocksList) => {
    const selectedLote = flocksList.find(f => f.id_lote === loteId);
    if (!selectedLote) return null;

    // Simulate weight between 25 and 80 grams
    const weight = Math.floor(Math.random() * 55 + 25);
    
    // Classify based on weight:
    // Jumbo: > 73g, AAA: 63-73g, AA: 53-63g, A: 43-53g, B: 33-43g, C: < 33g
    let selectedType;
    if (weight > 73) selectedType = eggTypes.find(t => t.tipo === 'Jumbo');
    else if (weight >= 63) selectedType = eggTypes.find(t => t.tipo === 'AAA');
    else if (weight >= 53) selectedType = eggTypes.find(t => t.tipo === 'AA');
    else if (weight >= 43) selectedType = eggTypes.find(t => t.tipo === 'A');
    else if (weight >= 33) selectedType = eggTypes.find(t => t.tipo === 'B');
    else selectedType = eggTypes.find(t => t.tipo === 'C');

    // Simulate quantity of eggs in this scan cycle (between 5 and 20)
    const qty = Math.floor(Math.random() * 15 + 5);

    // Save
    const newInvItem = {
      id_inventario_huevo: 'i_' + Date.now(),
      tipo_huevo: selectedType,
      cantidad: qty,
      peso_promedio: weight,
      lote: { 
        id_lote: selectedLote.id_lote, 
        nombre: selectedLote.nombre,
        ubicacion: selectedLote.ubicacion
      },
      produccion: { produccionFecha: new Date().toISOString() }
    };
    setInventory(prev => [newInvItem, ...prev]);

    const newHistoryItem = {
      id_produccion_huevo: 'ph_' + Date.now(),
      produccionFecha: new Date().toISOString(),
      lote: { nombre: selectedLote.nombre },
      tipo_huevo: selectedType,
      cantidady: qty
    };
    setHistoryItems(prev => [newHistoryItem, ...prev]);

    return { weight, typeName: selectedType.tipo, qty };
  };

  // Register Damaged Eggs
  const registerDamaged = (inventoryId, qty, reason) => {
    let targetItem = null;
    
    setInventory(prev => prev.map(item => {
      if (item.id_inventario_huevo === inventoryId) {
        const damageQty = Math.min(item.cantidad, Number(qty));
        targetItem = { ...item, cantidad: damageQty };
        
        return {
          ...item,
          cantidad: item.cantidad - damageQty
        };
      }
      return item;
    }).filter(item => item.cantidad > 0)); // Remove from active inventory if qty is 0

    if (targetItem) {
      const damagedObj = {
        registeredAt: new Date().toISOString(),
        inventario: {
          lote: { nombre: targetItem.lote?.nombre },
          tipo_huevo: targetItem.tipo_huevo
        },
        cantidad: targetItem.cantidad,
        razon: reason
      };
      setDamagedItems(prev => [damagedObj, ...prev]);
      return true;
    }
    return false;
  };

  // Edit Inventory record
  const updateInventory = (id, loteId, tipoHuevoId, cantidad, flocksList) => {
    const selectedLote = flocksList.find(f => f.id_lote === loteId);
    const selectedType = eggTypes.find(t => t.id_tipo === tipoHuevoId);
    
    setInventory(prev => prev.map(item => {
      if (item.id_inventario_huevo === id) {
        return {
          ...item,
          cantidad: Number(cantidad),
          tipo_huevo: selectedType || item.tipo_huevo,
          lote: selectedLote ? {
            id_lote: selectedLote.id_lote,
            nombre: selectedLote.nombre,
            ubicacion: selectedLote.ubicacion
          } : item.lote
        };
      }
      return item;
    }));
  };

  // Delete Inventory record
  const deleteInventory = (id) => {
    setInventory(prev => prev.filter(item => item.id_inventario_huevo !== id));
  };

  return {
    eggTypes,
    inventory,
    damagedItems,
    historyItems,
    totalToday,
    getCountByType,
    classifyEggsManual,
    simulateAutoClassification,
    registerDamaged,
    updateInventory,
    deleteInventory
  };
}
