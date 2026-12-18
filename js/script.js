// Menu qui se referme sur mobile après un clic + thème clair/sombre mémorisé.
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const btn = document.getElementById('themeToggle');
    const apply = (theme) => {
        root.setAttribute('data-bs-theme', theme);
        if (btn) {
            const dark = theme === 'dark';
            btn.querySelector('i').className = dark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
            btn.querySelector('span').textContent = dark ? 'Thème clair' : 'Thème sombre';
        }
    };
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { /* stockage indisponible */ }
    apply(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    if (btn) {
        btn.addEventListener('click', () => {
            const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
            apply(next);
            try { localStorage.setItem('theme', next); } catch (e) { /* ignoré */ }
        });
    }
});
