import themeReducer, {
  toggleTheme,
  setTheme,
  selectThemeColors,
} from '../src/features/theme/themeSlice';
import { darkColors, lightColors } from '../src/features/theme/theme';

describe('Theme Redux Slice & Theme Mode', () => {
  it('should initialize with dark mode by default for space discovery theme', () => {
    const state = themeReducer(undefined, { type: 'unknown' });
    expect(state.mode).toBe('dark');
  });

  it('should toggle from dark to light mode', () => {
    const initialState = { mode: 'dark' as const };
    const nextState = themeReducer(initialState, toggleTheme());
    expect(nextState.mode).toBe('light');
  });

  it('should toggle from light back to dark mode', () => {
    const initialState = { mode: 'light' as const };
    const nextState = themeReducer(initialState, toggleTheme());
    expect(nextState.mode).toBe('dark');
  });

  it('should set explicit theme mode', () => {
    const initialState = { mode: 'light' as const };
    const nextState = themeReducer(initialState, setTheme('dark'));
    expect(nextState.mode).toBe('dark');
  });

  it('should select correct color tokens based on current theme mode', () => {
    expect(selectThemeColors({ theme: { mode: 'dark' } })).toEqual(darkColors);
    expect(selectThemeColors({ theme: { mode: 'light' } })).toEqual(lightColors);
  });
});
