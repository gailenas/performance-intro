const express = require('express');
const path = require('path');
const crypto = require('crypto');
const app = express();
const PORT = 3000;

// Authentication
const VALID_USERNAME = 'admin';
const VALID_PASSWORD = 'admin';
let validTokens = new Set(); // Store valid bearer tokens

// Purchase tracking
let purchaseCount = 0;
let purchases = {}; // Track purchases by product ID: { productId: { name, count } }

// Middleware
app.use(express.json());

// Serve static files
app.use(express.static(__dirname));

// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  if (!validTokens.has(token)) {
    return res.status(403).json({ error: 'Invalid or expired token.' });
  }

  next();
}

// Route 1: Home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Route 2: Facts page
app.get('/facts', (req, res) => {
  res.sendFile(path.join(__dirname, 'facts.html'));
});

// Route 3: Product detail page
app.get('/product/:id', (req, res) => {
  res.sendFile(path.join(__dirname, 'product.html'));
});

// API Route: Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    // Generate a random token
    const token = crypto.randomBytes(32).toString('hex');
    validTokens.add(token);

    res.json({
      success: true,
      token: token,
      message: 'Login successful'
    });
  } else {
    res.status(401).json({
      success: false,
      error: 'Invalid username or password'
    });
  }
});

// API Route 1: Shop products data
app.get('/api/home', (req, res) => {
  res.json({
    title: "Carrot Shop - Fresh Vegetables",
    subtitle: "Premium quality carrots and bundles",
    products: [
      {
        id: 1,
        name: "1 Carrot",
        description: "Fresh organic carrot",
        price: 1.50,
        currency: "$"
      },
      {
        id: 2,
        name: "2 Carrots",
        description: "Two fresh organic carrots",
        price: 2.50,
        currency: "$"
      },
      {
        id: 3,
        name: "Carrots & Aubergine Bundle",
        description: "Bundle of 2 carrots and 1 aubergine",
        price: 5.00,
        currency: "$"
      }
    ]
  });
});

// API Route 2: Facts page data
app.get('/api/facts', (req, res) => {
  res.json({
    title: "Amazing Carrot Facts!",
    subtitle: "Discover interesting facts about carrots",
    facts: [
      "Carrots were originally purple or white. Orange carrots were developed in the Netherlands in the 17th century.",
      "The world's longest carrot was grown in the UK and measured over 20 feet long!",
      "Eating too many carrots can turn your skin slightly orange due to beta-carotene. This condition is called carotenemia and is harmless.",
      "Carrots are 88% water, making them a hydrating snack.",
      "The myth that carrots improve night vision came from British WWII propaganda to hide the use of radar technology."
    ]
  });
});

// API Route 3: Protected parsnip product (requires authentication)
app.get('/api/product/parsnip', authenticateToken, (req, res) => {
  const parsnip = {
    id: 4,
    name: "Premium Parsnip",
    description: "Exclusive premium parsnip",
    fullDescription: "A rare and exclusive premium parsnip, available only to our valued admin customers. Sweet, earthy flavor perfect for roasting or adding to soups. This specialty item is carefully selected and reserved for authenticated users only.",
    price: 3.50,
    currency: "$",
    inStock: true,
    weight: "150g",
    origin: "Premium Local Farm",
    exclusive: true
  };

  res.json(parsnip);
});

// API Route 4: Individual product details
app.get('/api/product/:id', (req, res) => {
  const productId = parseInt(req.params.id);

  const products = {
    1: {
      id: 1,
      name: "1 Carrot",
      description: "Fresh organic carrot",
      fullDescription: "A single premium organic carrot, freshly harvested from local farms. Rich in beta-carotene, fiber, and essential vitamins. Perfect for snacking or cooking.",
      price: 1.50,
      currency: "$",
      inStock: true,
      weight: "100g",
      origin: "Local Farm"
    },
    2: {
      id: 2,
      name: "2 Carrots",
      description: "Two fresh organic carrots",
      fullDescription: "A pair of premium organic carrots, perfect for a healthy snack or adding to your favorite recipes. Crunchy, sweet, and packed with nutrients.",
      price: 2.50,
      currency: "$",
      inStock: true,
      weight: "200g",
      origin: "Local Farm"
    },
    3: {
      id: 3,
      name: "Carrots & Aubergine Bundle",
      description: "Bundle of 2 carrots and 1 aubergine",
      fullDescription: "The perfect vegetable bundle! Includes 2 fresh organic carrots and 1 premium aubergine (eggplant). Great value and ideal for making delicious Mediterranean dishes.",
      price: 5.00,
      currency: "$",
      inStock: true,
      weight: "500g",
      origin: "Local Farm"
    }
  };

  const product = products[productId];

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// API Route 4: Increment purchase counter and track product details
app.post('/api/purchase', (req, res) => {
  const { productId, productName, price } = req.body;

  purchaseCount++;

  // Track individual product purchases
  if (!purchases[productId]) {
    purchases[productId] = {
      id: productId,
      name: productName,
      price: price,
      count: 0
    };
  }
  purchases[productId].count++;

  console.log(`Purchase made! Product: ${productName}, Total purchases: ${purchaseCount}`);

  res.json({
    success: true,
    purchaseCount: purchaseCount,
    purchases: Object.values(purchases)
  });
});

// API Route 5: Get purchase count and breakdown
app.get('/api/purchase-count', (req, res) => {
  res.json({
    purchaseCount: purchaseCount,
    purchases: Object.values(purchases)
  });
});

app.listen(PORT, () => {
  console.log(`Carrot server running at http://localhost:${PORT}`);
  console.log(`Home page: http://localhost:${PORT}/`);
  console.log(`Facts page: http://localhost:${PORT}/facts`);
});
