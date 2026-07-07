import React, { useState, useMemo } from 'react';
import { useCatalog } from '../context/CatalogContext';

export const ProductTable: React.FC = () => {
  // 1. SIEMPRE Declarar todos los hooks primero arriba
  const { products, status } = useCatalog();
  const [searchTerm, setSearchTerm] = useState('');

  // Filtrado reactivo (ahora siempre se registra en el orden de hooks)
  const filteredProducts = useMemo(() => {
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // 2. DESPUÉS de los hooks, hacemos los retornos condicionales de la UI
  if (status !== 'success' || products.length === 0) return null;

  const handleExportExcel = () => {
    alert("Simulación de Exportación: Generando archivo .xlsx con " + filteredProducts.length + " productos.");
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-gray-900/40 border border-gray-800 rounded-xl p-6 shadow-xl backdrop-blur-md animate-fadeIn mt-4">
      {/* ... Todo el resto del JSX se mantiene exactamente igual ... */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-100">Datos Extraídos del Catálogo</h3>
          <p className="text-xs text-gray-400">Registros normalizados listos para sincronización</p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Buscar por SKU o Nombre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-1.5 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors w-full sm:w-64"
          />

          <button
            onClick={handleExportExcel}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-4 py-1.5 rounded-lg text-sm transition-colors shadow-md shadow-emerald-900/20 whitespace-nowrap"
          >
            Exportar a Excel
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border border-gray-800 rounded-lg bg-gray-950/50">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 bg-gray-900/30">
              <th className="p-3 text-xs font-semibold uppercase tracking-wider text-gray-400 w-1/4">SKU / Referencia</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-wider text-gray-400 w-1/2">Nombre del Producto</th>
              <th className="p-3 text-xs font-semibold uppercase tracking-wider text-gray-400 w-1/4 text-right">Precio Neto</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60 text-sm">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.sku} className="hover:bg-gray-900/20 transition-colors">
                  <td className="p-3 font-mono text-xs text-blue-400 font-medium">{product.sku}</td>
                  <td className="p-3 text-gray-200">{product.name}</td>
                  <td className="p-3 font-mono text-right text-gray-200">${product.price.toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-8 text-center text-gray-500 text-sm">
                  No se encontraron productos que coincidan con la búsqueda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-right">
        <span className="text-xs text-gray-500 font-mono">
          Total registros: {filteredProducts.length}
        </span>
      </div>
    </div>
  );
};