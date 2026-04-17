const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

// Generate 12,000 products
const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Other'];
const adjectives = ['Premium', 'Professional', 'Basic', 'Advanced', 'Deluxe', 'Standard', 'Elite', 'Pro', 'Ultra', 'Supreme'];
const products = ['Headphones', 'Watch', 'Cable', 'T-Shirt', 'Shoes', 'Mat', 'Book', 'Lamp', 'Maker', 'Speaker', 'Stand', 'Monitor', 'Keyboard', 'Mouse', 'Backpack', 'Jacket', 'Pants', 'Hat', 'Phone', 'Tablet'];

const sampleProducts = [];

for (let i = 1; i <= 12000; i++) {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const product = products[Math.floor(Math.random() * products.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const price = parseFloat((Math.random() * 500 + 10).toFixed(2));
  const stock = Math.floor(Math.random() * 200 + 10);
  const rating = parseFloat((Math.random() * 1.5 + 3.5).toFixed(1));
  const reviews = Math.floor(Math.random() * 500);

  sampleProducts.push({
    name: `${adjective} ${product} #${i}`,
    description: `High-quality ${adjective.toLowerCase()} ${product.toLowerCase()} with premium features and excellent durability for everyday use`,
    price,
    category,
    stock,
    image: `https://via.placeholder.com/300?text=${adjective}+${product.replace(/\s+/g, '+')}+${i}`,
    rating,
    reviews,
  });
}

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully added ${sampleProducts.length} products to the database!`);

    // Display products
    const allProducts = await Product.find({});
    console.log('\nProducts in database:');
    allProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
