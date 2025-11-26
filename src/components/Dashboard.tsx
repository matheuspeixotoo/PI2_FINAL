import { useState } from 'react';
import { 
  Users, 
  Pill, 
  Truck, 
  BarChart3, 
  LogOut,
  Menu,
  X,
  Moon,
  Sun
} from 'lucide-react';
import { ClientesPage } from './pages/ClientesPage';
import { MedicamentosPage } from './pages/MedicamentosPage';
import { EntregasPage } from './pages/EntregasPage';
import { DashboardPage } from './pages/DashboardPage';
import { useDarkMode } from '../contexts/DarkModeContext';

interface DashboardProps {
  onLogout: () => void;
}

type Page = 'dashboard' | 'clientes' | 'medicamentos' | 'entregas';

export function Dashboard({ onLogout }: DashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const menuItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: BarChart3 },
    { id: 'clientes' as Page, label: 'Clientes', icon: Users },
    { id: 'medicamentos' as Page, label: 'Medicamentos', icon: Pill },
    { id: 'entregas' as Page, label: 'Entregas', icon: Truck },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'clientes':
        return <ClientesPage />;
      case 'medicamentos':
        return <MedicamentosPage />;
      case 'entregas':
        return <EntregasPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className={`flex h-screen ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
      <aside
        className={`${isDarkMode ? 'bg-gray-900' : 'bg-blue-900'} text-white transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          {isSidebarOpen && (
            <div className="flex items-center gap-3">
              <h1 className="text-white">Kurama</h1>
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-blue-800'
                }`}
                title={isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={`p-2 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-blue-800'
            }`}
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="mt-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-blue-800'
              } ${
                currentPage === item.id 
                  ? `${isDarkMode ? 'bg-gray-800' : 'bg-blue-800'} border-l-4 border-white` 
                  : ''
              }`}
            >
              <item.icon className="w-5 h-5" />
              {isSidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-64 p-4">
          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-blue-800'
            }`}
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 overflow-auto ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        {renderPage()}
      </main>
    </div>
  );
}