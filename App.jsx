import React, { useState } from 'react';

/**
 * COMPONENTE PRINCIPAL: RackMaster
 * Este archivo gestiona la visualización de racks y estados de depósito.
 */
export default function App() {
  const [etiquetas, setEtiquetas] = useState([
    { id: 1, rack: 'A-01', nivel: '01', posicion: '01', estado: 'Ocupado' },
    { id: 2, rack: 'A-01', nivel: '01', posicion: '02', estado: 'Vacío' },
    { id: 3, rack: 'B-05', nivel: '03', posicion: '12', estado: 'Ocupado' },
  ]);

  // Estilos básicos en objetos para evitar errores de CSS externo
  const estilos = {
    contenedor: { padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' },
    titulo: { color: '#2c3e50', borderBottom: '2px solid #eee', paddingBottom: '10px' },
    tabla: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    celda: { border: '1px solid #ddd', padding: '12px', textAlign: 'center' },
    encabezado: { backgroundColor: '#34495e', color: 'white' },
    boton: { 
      marginTop: '20px', 
      padding: '10px 20px', 
      backgroundColor: '#27ae60', 
      color: 'white', 
      border: 'none', 
      borderRadius: '4px', 
      cursor: 'pointer' 
    }
  };

  return (
    <div style={estilos.contenedor}>
      <h1 style={estilos.titulo}>Maestro de Racks y Depósitos</h1>
      <p>Gestión de ubicaciones y etiquetado de inventario para el sistema.</p>
      
      <table style={estilos.tabla}>
        <thead>
          <tr style={estilos.encabezado}>
            <th style={estilos.celda}>Rack</th>
            <th style={estilos.celda}>Nivel</th>
            <th style={estilos.celda}>Posición</th>
            <th style={estilos.celda}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {etiquetas.map((item) => (
            <tr key={item.id}>
              <td style={estilos.celda}>{item.rack}</td>
              <td style={estilos.celda}>{item.nivel}</td>
              <td style={estilos.celda}>{item.posicion}</td>
              <td style={{ 
                ...estilos.celda, 
                color: item.estado === 'Ocupado' ? '#e74c3c' : '#2ecc71',
                fontWeight: 'bold'
              }}>
                {item.estado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <button 
        style={estilos.boton}
        onClick={() => window.print()}
      >
        Imprimir Etiquetas de Rack
      </button>
    </div>
  );
}