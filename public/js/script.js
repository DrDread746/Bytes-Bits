document.addEventListener('DOMContentLoaded', function() {
    const allButtons = document.querySelectorAll('.searchBtn');
    const searchBar = document.querySelector('.searchBar');
    const searchInput = document.getElementById('searchInput');
    const searchClose = document.getElementById('searchClose');

    allButtons.forEach(button => {
        button.addEventListener('click', function() {
            searchBar.classList.add('open');
            this.setAttribute('aria-expanded', 'true');
            // Timeout ensures focus happens after the animation starts
            setTimeout(() => searchInput.focus(), 300); 
        });
    });

    searchClose.addEventListener('click', function() {
        searchBar.classList.remove('open');
        // Reset the aria-expanded on all buttons
        allButtons.forEach(btn => btn.setAttribute('aria-expanded', 'false'));
    });
});