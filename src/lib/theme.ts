export type ThemePreference = 'system' | 'light' | 'dark';

export const THEME_STORAGE_KEY = 'stackflip-theme';

export function readStoredTheme(): ThemePreference {
	if (typeof window === 'undefined') return 'system';
	try {
		const value = window.localStorage.getItem(THEME_STORAGE_KEY);
		if (value === 'light' || value === 'dark' || value === 'system') {
			return value;
		}
	} catch {
		// Ignore storage restrictions (e.g. private browsing).
	}
	return 'system';
}

export function resolveIsDark(preference: ThemePreference): boolean {
	if (preference === 'dark') return true;
	if (preference === 'light') return false;
	if (typeof window === 'undefined') return false;
	return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function applyTheme(preference: ThemePreference): void {
	if (typeof document === 'undefined') return;
	const isDark = resolveIsDark(preference);
	const root = document.documentElement;
	root.classList.toggle('dark', isDark);
	root.dataset.themePreference = preference;
	root.style.colorScheme = isDark ? 'dark' : 'light';
}

export function persistTheme(preference: ThemePreference): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(THEME_STORAGE_KEY, preference);
	} catch {
		// Ignore storage restrictions.
	}
}
