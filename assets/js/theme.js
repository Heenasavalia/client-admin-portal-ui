// Theme Toggle Functionality
(function() {
    // Get saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply theme immediately to prevent flash
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-bs-theme', theme);
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }
    
    // Initialize theme on load
    applyTheme(savedTheme);
    
    // Theme toggle function
    window.toggleTheme = function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        updateThemeIcon(newTheme);
    };
    
    // Update theme icon
    function updateThemeIcon(theme) {
        const themeIcons = document.querySelectorAll('.theme-icon, #theme-icon');
        themeIcons.forEach(icon => {
            if (theme === 'dark') {
                icon.className = 'fas fa-sun theme-icon';
                icon.id = 'theme-icon';
            } else {
                icon.className = 'fas fa-moon theme-icon';
                icon.id = 'theme-icon';
            }
        });
    }
    
    // Initialize icon on load
    updateThemeIcon(savedTheme);
})();

