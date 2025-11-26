import { useState } from 'react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { DarkModeProvider } from './contexts/DarkModeContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <DarkModeProvider>
      <Dashboard onLogout={() => setIsAuthenticated(false)} />
    </DarkModeProvider>
  );
}