import React, { createContext, useContext, useState } from 'react';

// 1. Tipados estrictos para el dominio del negocio
export interface Product {
  sku: string;
  name: string;
  price: number;
}

export type ProcessStatus = 'idle' | 'uploading' | 'processing' | 'saving' | 'success' | 'error';

interface CatalogContextType {
  status: ProcessStatus;
  products: Product[];
  error: string | null;
  processCatalog: (file: File) => Promise<void>;
  resetContext: () => void;
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

// 2. Provider que gestionará el estado global de la ingesta
export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<ProcessStatus>('idle');
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Simulación del pipeline E2E con retardos (Mock temporizado para la Fase 1)
  const processCatalog = async (file: File) => {
    try {
      setError(null);
      
      // Paso 1: Subiendo archivo
      setStatus('uploading');
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Paso 2: Backend procesando texto con la IA
      setStatus('processing');
      await new Promise((resolve) => setTimeout(resolve, 2500));

      // Paso 3: Guardando registros relacionales
      setStatus('saving');
      await new Promise((resolve) => setTimeout(resolve, 1200));

      // Mock de respuesta exitosa del servidor
      const mockProducts: Product[] = [
        { sku: 'REF-1092', name: 'Camiseta Algodón Orgánico Oxford', price: 29.99 },
        { sku: 'REF-3042', name: 'Jeans Slim Fit Denim Elástico', price: 49.50 },
        { sku: 'REF-8812', name: 'Chaqueta Impermeable Cortavientos', price: 75.00 },
      ];

      setProducts(mockProducts);
      setStatus('success');
    } catch (err) {
      setError('Ocurrió un error al procesar el catálogo en el servidor.');
      setStatus('error');
    }
  };

  const resetContext = () => {
    setStatus('idle');
    setProducts([]);
    setError(null);
  };

  return (
    <CatalogContext.Provider value={{ status, products, error, processCatalog, resetContext }}>
      {children}
    </CatalogContext.Provider>
  );
};

// 3. Custom Hook de acceso seguro para los componentes
export const useCatalog = () => {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog debe ser utilizado dentro de un CatalogProvider');
  }
  return context;
};