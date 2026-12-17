// Shares the current theme with every screen, and remembers the choice.
//
// Screens use it in two ways:
//   const { colors } = useTheme();            // when they need a color directly, like an icon
//   const styles = useStyles(createStyles);   // for their StyleSheet (see any component)

import { createContext, ReactNode, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_THEME_ID, getThemeById, Theme } from '../constants/theme';
import { loadThemeId, saveThemeId } from '../storage/themeStorage';

interface ThemeContextValue {
  theme: Theme;
  setThemeId: (id: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState(DEFAULT_THEME_ID);
  const [isLoading, setIsLoading] = useState(true);
  const canSave = useRef(false); // same safety idea as the profile: never overwrite after a failed load

  useEffect(() => {
    loadThemeId().then((saved) => {
      if (saved !== null) {
        setThemeId(saved);
        canSave.current = true;
      }
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (canSave.current) saveThemeId(themeId);
  }, [themeId]);

  const value = useMemo(() => ({ theme: getThemeById(themeId), setThemeId }), [themeId]);

  // Wait for the saved theme before drawing anything, so you never see a flash of the wrong colors.
  if (isLoading) return null;

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>.');
  }
  const { theme, setThemeId } = context;
  return { theme, setThemeId, colors: theme.colors, tints: theme.tints, passport: theme.passport };
}

// Builds a component's styles from the current theme. "createStyles" is a function that
// takes the theme and returns StyleSheet.create({...}). It re-runs only when the theme changes.
export function useStyles<T>(createStyles: (theme: Theme) => T): T {
  const { theme } = useTheme();
  return useMemo(() => createStyles(theme), [createStyles, theme]);
}
