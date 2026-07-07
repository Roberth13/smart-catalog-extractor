import { Dropzone } from './components/Dropzone';
import { StatusCard } from './components/StatusCard';
import { ProductTable } from './components/ProductTable';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-50 flex flex-col items-center justify-start p-6 pt-16">
      <header className="mb-10 text-center max-w-2xl">
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Smart Catalog Extractor
        </h1>
        <p className="text-gray-400 mt-3 text-base">
          Pipeline Automatizado de Ingesta e Inteligencia Artificial para Catálogos de Proveedores.
        </p>
      </header>

      <main className="w-full max-w-4xl flex flex-col gap-6">
        <Dropzone />
        <StatusCard />
        <ProductTable />
      </main>
    </div>
  );
}

export default App;