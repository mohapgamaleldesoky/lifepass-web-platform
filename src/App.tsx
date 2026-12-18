import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { AppRoutes } from './routes/AppRoutes';

function ThemedRoutes() {
  const { theme } = useTheme();
  return (
    <div className={theme === 'dark' ? 'theme-dark' : 'theme-light'}>
      <AppRoutes />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ThemedRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
