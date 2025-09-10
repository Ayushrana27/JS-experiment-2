<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title  style="background-color: black;">Dynamic Product Filter</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
    }
    select {
      padding: 8px;
      font-size: 16px;
      margin-bottom: 20px;
    }
    .products {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 15px;
    }
    .product {
      padding: 15px;
      border: 1px solid #ccc;
      border-radius: 8px;
      text-align: center;
      background: #f9f9f9;
      transition: transform 0.2s ease;
    }
    .product:hover {
      transform: scale(1.05);
    }
  </style>
</head>
<body>
  <h2 style="background-color: whitesmoke;">Dynamic Product Filter</h2>

  <label for="filter">Filter by category: </label>
  <select id="filter">
    <option value="all">All</option>
    <option value="shoes">Shoes</option>
    <option value="shirts">Shirts</option>
    <option value="gadgets">Gadgets</option>
  </select>

  <div class="products" id="productList">
    <div class="product" data-category="shoes">Running Shoes</div>
    <div class="product" data-category="shoes">Sneakers</div>
    <div class="product" data-category="shirts">Casual Shirt</div>
    <div class="product" data-category="shirts">Formal Shirt</div>
    <div class="product" data-category="gadgets">Smartphone</div>
    <div class="product" data-category="gadgets">Smartwatch</div>
  </div>

  <script>
    const filter = document.getElementById('filter');
    const products = document.querySelectorAll('.product');

    filter.addEventListener('change', () => {
      const value = filter.value;

      products.forEach(product => {
        if (value === 'all' || product.dataset.category === value) {
          product.style.display = 'block';
        } else {
          product.style.display = 'none';
        }
      });
    });
  </script>
</body>
</html>
