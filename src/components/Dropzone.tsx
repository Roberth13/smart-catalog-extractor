import React, { useState, useCallback } from 'react';
import { useCatalog } from '../context/CatalogContext';

export const Dropzone: React.FC = () => {
  const { processCatalog, status } = useCatalog();
  const [isDragActive, setIsDragActive] = useState(false);

  // Manejadores de eventos de arrastre
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  }, []);

  // Procesar archivo al soltarlo
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf") {
        processCatalog(file);
      } else {
        alert("Por favor, sube únicamente archivos PDF.");
      }
    }
  }, [processCatalog]);

  // Procesar archivo desde el input manual
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type === "application/pdf") {
        processCatalog(file);
      } else {
        alert("Por favor, sube únicamente archivos PDF.");
      }
    }
  }, [processCatalog]);

  // Si ya se está procesando el archivo, deshabilitamos visualmente la zona
  const isDisabled = status !== 'idle' && status !== 'success' && status !== 'error';

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all duration-300 ${
          isDragActive 
            ? "border-blue-500 bg-blue-500/10 scale-[1.01]" 
            : "border-gray-700 bg-gray-900/40 hover:border-gray-500"
        } ${isDisabled ? "opacity-40 pointer-events-none" : "cursor-pointer"}`}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept=".pdf"
          onChange={handleChange}
          disabled={isDisabled}
        />
        
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
          {/* Icono Representativo de Carga */}
          <svg
            className={`w-12 h-12 mb-4 transition-transform duration-300 ${isDragActive ? "scale-110 text-blue-500" : "text-gray-400"}`}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 16"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
            />
          </svg>
          <p className="mb-2 text-sm text-gray-200">
            <span className="font-semibold">Haz clic para subir</span> o arrastra y suelta el catálogo
          </p>
          <p className="text-xs text-gray-400">Solo archivos PDF (Simulación Pipeline de Ingesta)</p>
        </div>
      </div>
    </div>
  );
};