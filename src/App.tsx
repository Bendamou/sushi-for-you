import { useState, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider.tsx';
import AppRoutes from './routes/AppRoutes';

function App() {
  const [isDark, setIsDark] = useState(true);

  // Gestion du mode sombre / clair au niveau de la racine
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
      <BrowserRouter>
        <AuthProvider>
          <div className="bg-light text-gray-900 dark:bg-dark dark:text-gray-100 transition-colors duration-500 font-sans min-h-screen">
            <AppRoutes
                isDark={isDark}
                toggleTheme={() => setIsDark(!isDark)}
            />
          </div>
        </AuthProvider>
      </BrowserRouter>
  );
}

export default App;