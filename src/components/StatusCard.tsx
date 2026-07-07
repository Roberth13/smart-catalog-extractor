import React from 'react';
import { useCatalog } from '../context/CatalogContext';
import type { ProcessStatus } from '../context/CatalogContext';

export const StatusCard: React.FC = () => {
  const { status, error, resetContext } = useCatalog();

  // Si no hay proceso activo ni errores/éxitos, no mostramos nada
  if (status === 'idle') return null;

  // Helper para definir los estilos y estados de cada paso del pipeline
  const getStepStatus = (currentStatus: ProcessStatus, step: 'upload' | 'ai' | 'db') => {
    const statusOrder: ProcessStatus[] = ['idle', 'uploading', 'processing', 'saving', 'success'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    
    const stepIndexes = {
      upload: 1,
      ai: 2,
      db: 3
    };

    const targetIndex = stepIndexes[step];

    if (currentStatus === 'error') return { label: '❌ Fallido', color: 'text-red-400 font-medium' };
    if (currentIndex > targetIndex || currentStatus === 'success') return { label: '✨ Completado', color: 'text-emerald-400 font-medium' };
    if (currentIndex === targetIndex) return { label: '⚡ Procesando...', color: 'text-blue-400 font-medium animate-pulse' };
    return { label: '⏳ En espera', color: 'text-gray-500' };
  };

  const uploadStep = getStepStatus(status, 'upload');
  const aiStep = getStepStatus(status, 'ai');
  const dbStep = getStepStatus(status, 'db');

  return (
    <div className="w-full max-w-2xl mx-auto bg-gray-900/60 border border-gray-800 rounded-xl p-6 backdrop-blur-md shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-100 flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            {status !== 'success' && status !== 'error' && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            )}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${status === 'success' ? 'bg-emerald-500' : status === 'error' ? 'bg-red-500' : 'bg-blue-500'}`}></span>
          </span>
          Monitor del Pipeline de Ingesta
        </h3>
        
        {(status === 'success' || status === 'error') && (
          <button
            onClick={resetContext}
            className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg transition-colors border border-gray-700"
          >
            Procesar otro archivo
          </button>
        )}
      </div>

      {/* Línea de tiempo de los pasos del Backend */}
      <div className="space-y-4">
        {/* Paso 1: File Storage / Webhook */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-950/40 border border-gray-800/60">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-200">1. Almacenamiento de Archivo</span>
            <span className="text-xs text-gray-400">Simulación de recepción de webhook binario</span>
          </div>
          <span className={`text-xs font-mono ${uploadStep.color}`}>{uploadStep.label}</span>
        </div>

        {/* Paso 2: IA Processing */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-950/40 border border-gray-800/60">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-200">2. Extracción Inteligente (OpenAI GPT-4o-mini)</span>
            <span className="text-xs text-gray-400">Estructuración mediante Structured Outputs JSON</span>
          </div>
          <span className={`text-xs font-mono ${aiStep.color}`}>{aiStep.label}</span>
        </div>

        {/* Paso 3: Database Persistence */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-950/40 border border-gray-800/60">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-200">3. Persistencia Relacional</span>
            <span className="text-xs text-gray-400">Escritura en Base de Datos PostgreSQL mediante Prisma</span>
          </div>
          <span className={`text-xs font-mono ${dbStep.color}`}>{dbStep.label}</span>
        </div>
      </div>

      {/* Mensaje de error si el pipeline falla */}
      {error && (
        <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400 font-mono">
          {error}
        </div>
      )}
    </div>
  );
};