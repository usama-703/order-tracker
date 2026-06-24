import { useEffect } from 'react';
import { useApp } from './AppContext';

export default function ThemeEffect() {
  const { settings } = useApp();

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      settings.darkMode ? 'dark' : 'light'
    );
  }, [settings.darkMode]);

  return null;
}
