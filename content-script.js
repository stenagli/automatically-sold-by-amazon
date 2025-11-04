(function() {
    const form = document.getElementById('nav-search-bar-form');
    if (!form) return;

    if (!form.querySelector('input[name="rh"]')) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'rh';
        input.value = 'p_6:ATVPDKIKX0DER';
        form.appendChild(input);
        console.log('Added sold-by-Amazon filter');
    }
})();
