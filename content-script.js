(function() {
    const form = document.getElementById('nav-search-bar-form');
    if (!form) return;

    // Add hidden input if it doesn't exist
    if (!form.querySelector('input[name="emi"]')) {
        const emiInput = document.createElement('input');
        emiInput.type = 'hidden';
        emiInput.name = 'emi';
        emiInput.value = 'ATVPDKIKX0DER';
        form.appendChild(emiInput);
        console.log('Added sold-by-Amazon filter to search form');
    }
})();
