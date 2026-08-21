import { useState, useEffect } from 'react';

const initialBreeds = [
  { id_raza: 'r1', nombre: 'Lohmann Brown' },
  { id_raza: 'r2', nombre: 'Hy-Line W-36' },
  { id_raza: 'r3', nombre: 'Dekalb White' },
  { id_raza: 'r4', nombre: 'Isa Brown' }
];

const initialBarns = [
  { id_galpon: 'g1', codigo: 'G-001', nombre: 'Galpón de Crianza A', capacidad_max_aves: 1000, area: 120.5, unidadMedida: { nombre: 'Metro Cuadrado', abreviatura: 'm²' } },
  { id_galpon: 'g2', codigo: 'G-002', nombre: 'Galpón de Producción B', capacidad_max_aves: 800, area: 100.0, unidadMedida: { nombre: 'Metro Cuadrado', abreviatura: 'm²' } },
  { id_galpon: 'g3', codigo: 'G-003', nombre: 'Galpón de Crianza C', capacidad_max_aves: 1200, area: 150.0, unidadMedida: { nombre: 'Metro Cuadrado', abreviatura: 'm²' } },
  { id_galpon: 'g4', codigo: 'G-004', nombre: 'Galpón Auxiliar D', capacidad_max_aves: 500, area: 60.0, unidadMedida: { nombre: 'Metro Cuadrado', abreviatura: 'm²' } }
];

const initialFlocks = [
  {
    id_lote: 'l1',
    nombre: 'Lote Lohmann 2026-A',
    total_aves: 850,
    estado: 'ACTIVO',
    raza: initialBreeds[0],
    observacion: 'Lote ingresado a principios de año, buen estado de salud.',
    racion_alimento: '120g/día por ave',
    ubicacion: [{ galpon: initialBarns[0], Fecha: '2026-01-10T08:00:00.000Z' }]
  },
  {
    id_lote: 'l2',
    nombre: 'Lote Hy-Line 2026-B',
    total_aves: 720,
    estado: 'ACTIVO',
    raza: initialBreeds[1],
    observacion: 'Galpón climatizado, adaptándose bien.',
    racion_alimento: '115g/día por ave',
    ubicacion: [{ galpon: initialBarns[1], Fecha: '2026-02-15T09:30:00.000Z' }]
  },
  {
    id_lote: 'l3',
    nombre: 'Lote Dekalb 2025-C',
    total_aves: 950,
    estado: 'FINALIZADO',
    raza: initialBreeds[2],
    observacion: 'Producción finalizada exitosamente.',
    racion_alimento: '125g/día por ave',
    ubicacion: [{ galpon: initialBarns[2], Fecha: '2025-05-20T07:00:00.000Z' }]
  },
  {
    id_lote: 'l4',
    nombre: 'Lote Isa 2026-C',
    total_aves: 1000,
    estado: 'ACTIVO',
    raza: initialBreeds[3],
    observacion: 'Nuevo lote, en fase de adaptación inicial.',
    racion_alimento: '110g/día por ave',
    ubicacion: [{ galpon: initialBarns[3], Fecha: '2026-06-01T10:00:00.000Z' }]
  }
];

const initialHistory = [
  { id_historial_asignacion_lote: 'h1', fecha: '2026-01-10T08:00:00Z', descripcion: 'Lote Creado y Asignado', nombre_elemento: 'Lote Lohmann 2026-A', cantidad_asignada: 850, raza_nombre: 'Lohmann Brown', galpon: initialBarns[0], usuario: 'Administrador Sena' },
  { id_historial_asignacion_lote: 'h2', fecha: '2026-02-15T09:30:00Z', descripcion: 'Lote Creado y Asignado', nombre_elemento: 'Lote Hy-Line 2026-B', cantidad_asignada: 720, raza_nombre: 'Hy-Line W-36', galpon: initialBarns[1], usuario: 'Diego Operario' },
  { id_historial_asignacion_lote: 'h3', fecha: '2025-05-20T07:00:00Z', descripcion: 'Lote Creado y Asignado', nombre_elemento: 'Lote Dekalb 2025-C', cantidad_asignada: 950, raza_nombre: 'Dekalb White', galpon: initialBarns[2], usuario: 'Administrador Sena' },
  { id_historial_asignacion_lote: 'h4', fecha: '2026-06-01T10:00:00Z', descripcion: 'Lote Creado y Asignado', nombre_elemento: 'Lote Isa 2026-C', cantidad_asignada: 1000, raza_nombre: 'Isa Brown', galpon: initialBarns[3], usuario: 'Administrador Sena' }
];

export function useFlocks() {
  const [flocks, setFlocks] = useState(() => {
    const local = localStorage.getItem('senavicola_flocks');
    return local ? JSON.parse(local) : initialFlocks;
  });

  const [barns, setBarns] = useState(() => {
    const local = localStorage.getItem('senavicola_barns');
    return local ? JSON.parse(local) : initialBarns;
  });

  const [breeds] = useState(initialBreeds);

  const [history, setHistory] = useState(() => {
    const local = localStorage.getItem('senavicola_flocks_history');
    return local ? JSON.parse(local) : initialHistory;
  });

  useEffect(() => {
    localStorage.setItem('senavicola_flocks', JSON.stringify(flocks));
  }, [flocks]);

  useEffect(() => {
    localStorage.setItem('senavicola_barns', JSON.stringify(barns));
  }, [barns]);

  useEffect(() => {
    localStorage.setItem('senavicola_flocks_history', JSON.stringify(history));
  }, [history]);

  // Barn CRUD
  const addBarn = (barnData) => {
    const newBarn = {
      id_galpon: 'g_' + Date.now(),
      codigo: barnData.codigo,
      nombre: barnData.nombre,
      capacidad_max_aves: Number(barnData.capacidad_max_aves),
      area: Number(barnData.area),
      unidadMedida: { nombre: 'Metro Cuadrado', abreviatura: 'm²' }
    };
    setBarns(prev => [...prev, newBarn]);
    return newBarn;
  };

  const updateBarn = (id, barnData) => {
    setBarns(prev => prev.map(b => b.id_galpon === id ? {
      ...b,
      codigo: barnData.codigo,
      nombre: barnData.nombre,
      capacidad_max_aves: Number(barnData.capacidad_max_aves),
      area: Number(barnData.area)
    } : b));
  };

  const deleteBarn = (id) => {
    setBarns(prev => prev.filter(b => b.id_galpon !== id));
  };

  // Flock CRUD
  const addFlock = (flockData, currentUser) => {
    const raza = breeds.find(b => b.id_raza === flockData.razaId) || { nombre: 'Desconocida' };
    const galpon = barns.find(b => b.id_galpon === flockData.galponId) || initialBarns[0];
    
    const newFlock = {
      id_lote: 'l_' + Date.now(),
      nombre: flockData.nombre,
      total_aves: Number(flockData.total_aves),
      estado: 'ACTIVO',
      raza: raza,
      observacion: flockData.observacion || '',
      racion_alimento: flockData.racion_alimento || '',
      ubicacion: [{ galpon: galpon, Fecha: new Date().toISOString() }]
    };

    setFlocks(prev => [...prev, newFlock]);

    // Record in history
    const histItem = {
      id_historial_asignacion_lote: 'h_' + Date.now(),
      fecha: new Date().toISOString(),
      descripcion: 'Lote Creado y Asignado',
      nombre_elemento: flockData.nombre,
      cantidad_asignada: Number(flockData.total_aves),
      raza_nombre: raza.nombre,
      galpon: galpon,
      usuario: currentUser?.nombre || 'Administrador Sena'
    };
    setHistory(prev => [histItem, ...prev]);

    return newFlock;
  };

  const updateFlock = (id, flockData) => {
    const raza = breeds.find(b => b.id_raza === flockData.razaId);
    const galpon = barns.find(b => b.id_galpon === flockData.galponId);

    setFlocks(prev => prev.map(f => {
      if (f.id_lote === id) {
        const updatedUbicacion = galpon 
          ? [{ galpon, Fecha: new Date().toISOString() }] 
          : f.ubicacion;

        return {
          ...f,
          nombre: flockData.nombre,
          total_aves: Number(flockData.total_aves),
          observacion: flockData.observacion,
          racion_alimento: flockData.racion_alimento,
          estado: flockData.estado || f.estado,
          raza: raza || f.raza,
          ubicacion: updatedUbicacion
        };
      }
      return f;
    }));
  };

  const registerDeadBirds = (id, count, reason, date, currentUser) => {
    let flockName = '';
    let breedName = '';
    let galponObj = null;

    setFlocks(prev => prev.map(f => {
      if (f.id_lote === id) {
        flockName = f.nombre;
        breedName = f.raza?.nombre || '';
        galponObj = f.ubicacion?.[0]?.galpon || null;
        return {
          ...f,
          total_aves: Math.max(0, f.total_aves - Number(count))
        };
      }
      return f;
    }));

    // Record in history
    const histItem = {
      id_historial_asignacion_lote: 'h_dead_' + Date.now(),
      fecha: new Date(date).toISOString(),
      descripcion: `Registro de Aves Muertas (${reason})`,
      nombre_elemento: flockName,
      cantidad_asignada: -Number(count),
      raza_nombre: breedName,
      galpon: galponObj,
      usuario: currentUser?.nombre || 'Administrador Sena'
    };
    setHistory(prev => [histItem, ...prev]);
  };

  const finalizeFlock = (id, currentUser) => {
    let flockName = '';
    let breedName = '';
    let galponObj = null;

    setFlocks(prev => prev.map(f => {
      if (f.id_lote === id) {
        flockName = f.nombre;
        breedName = f.raza?.nombre || '';
        galponObj = f.ubicacion?.[0]?.galpon || null;
        return {
          ...f,
          estado: 'FINALIZADO'
        };
      }
      return f;
    }));

    // Record in history
    const histItem = {
      id_historial_asignacion_lote: 'h_fin_' + Date.now(),
      fecha: new Date().toISOString(),
      descripcion: 'Lote Finalizado',
      nombre_elemento: flockName,
      cantidad_asignada: 0,
      raza_nombre: breedName,
      galpon: galponObj,
      usuario: currentUser?.nombre || 'Administrador Sena'
    };
    setHistory(prev => [histItem, ...prev]);
  };

  return {
    flocks,
    barns,
    breeds,
    history,
    addBarn,
    updateBarn,
    deleteBarn,
    addFlock,
    updateFlock,
    registerDeadBirds,
    finalizeFlock
  };
}
