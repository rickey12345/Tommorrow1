import { reactive } from 'vue';

const state = reactive({
    currentTheme: localStorage.getItem('theme') || 'dark'
});

export const useThemeStore = () => {
    const toggleTheme = () => {
        state.currentTheme = state.currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', state.currentTheme);
        applyTheme();
    };
    const setTheme = (theme) => { state.currentTheme = theme; localStorage.setItem('theme', theme); applyTheme(); };
    const applyTheme = () => { document.documentElement.className = `theme-${state.currentTheme}`; };
    applyTheme();
    return { currentTheme: state.currentTheme, toggleTheme, setTheme };
};