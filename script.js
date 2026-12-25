// Add Product
document.getElementById('add-product-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        description: document.getElementById('description').value,
        price: document.getElementById('price').value,
        category: document.getElementById('category').value
    };
    fetch('http://localhost:3000/add-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.text()).then(alert);
});

// Load Inventory
document.getElementById('load-inventory').addEventListener('click', function() {
    fetch('http://localhost:3000/inventory')
    .then(res => res.json())
    .then(data => {
        const tbody = document.querySelector('#inventory-table tbody');
        tbody.innerHTML = '';
        data.forEach(item => {
            tbody.innerHTML += `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.product_name}</td>
                    <td>${item.supplier_name}</td>
                    <td><input type="number" value="${item.quantity}" id="qty-${item.id}"></td>
                    <td>${item.date_added}</td>
                    <td>
                        <button class="btn btn-sm btn-success" onclick="updateStock(${item.id})">Update</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteProduct(${item.product_id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    });
});

// Update Stock
function updateStock(id) {
    const qty = document.getElementById(`qty-${id}`).value;
    fetch(`http://localhost:3000/update-stock/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: qty })
    }).then(res => res.text()).then(alert);
}

// Delete Product
function deleteProduct(id) {
    fetch(`http://localhost:3000/delete-product/${id}`, { method: 'DELETE' })
    .then(res => res.text()).then(alert);
}

// Search Products
document.getElementById('search-btn').addEventListener('click', function() {
    const category = document.getElementById('search-category').value;
    fetch(`http://localhost:3000/search-products/${category}`)
    .then(res => res.json())
    .then(data => {
        let results = '<ul>';
        data.forEach(p => results += `<li>${p.name} - $${p.price}</li>`);
        results += '</ul>';
        document.getElementById('search-results').innerHTML = results;
    });
});