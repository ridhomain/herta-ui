/**
 * ThemeToggle Container
 * Standalone theme toggle that manages its own state
 */

import React, { useEffect, useState } from 'react';
import { ThemeToggle } from './index';

const THEME_STORAGE_KEY = 'herta-theme-mode';

export const ThemeToggleContainer: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return stored === 'dark';
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? 'dark' : 'light');

      // Update document class for CSS transitions
      if (isDarkMode) {
        document.documentElement.classList.add('dark-mode');
        document.body.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark-mode');
        document.body.setAttribute('data-theme', 'light');
      }

      // Trigger a custom event for theme change
      window.dispatchEvent(
        new CustomEvent('themeChange', { detail: { isDarkMode } }),
      );
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return <ThemeToggle isDark={isDarkMode} onChange={toggleTheme} />;
};

export default ThemeToggleContainer;
