import { useState } from "react";
import { ClientPage } from "./presentation/pages/ClientPage";
import { AdminPage } from "./presentation/pages/AdminPage";

function App() {
  const [view, setView] = useState<'client' | 'admin'>('client');

  return (
    <div>
      <nav style={{ background: '#111827', padding: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <button 
          onClick={() => setView('client')}
          style={{ 
            background: view === 'client' ? '#3b82f6' : 'transparent', 
            color: 'white', 
            border: view === 'client' ? 'none' : '1px solid #374151', 
            padding: '0.5rem 1rem', 
            borderRadius: '6px', 
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Vista Cliente
        </button>
        <button 
          onClick={() => setView('admin')}
          style={{ 
            background: view === 'admin' ? '#3b82f6' : 'transparent', 
            color: 'white', 
            border: view === 'admin' ? 'none' : '1px solid #374151', 
            padding: '0.5rem 1rem', 
            borderRadius: '6px', 
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Vista Administrador
        </button>
      </nav>
      
      <main>
        {view === 'client' ? <ClientPage /> : <AdminPage />}
      </main>
      <footer style={{ 
        textAlign: 'center', 
        padding: '0.5rem', 
        fontSize: '0.8rem', 
        color: '#9ca3af',
        backgroundColor: 'transparent'
      }}>
        Desarrollado por <a href="https://wa.me/5930983930386" target="_blank" rel="noopener noreferrer" style={{ color: '#9ca3af', textDecoration: 'none', fontWeight: '500' }}>PoliDevs</a>
      </footer>
    </div>
  );
}

export default App;
