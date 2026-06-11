document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const products = document.querySelectorAll('.product');

    searchInput.addEventListener('input', function() {
        const searchTerm = searchInput.value.toLowerCase();
        products.forEach(product => {
            const productName = product.querySelector('p:nth-of-type(2)').textContent.toLowerCase();
            if (productName.includes(searchTerm)) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});