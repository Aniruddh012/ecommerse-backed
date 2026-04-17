const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);

const createAdminUser = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');

    const adminEmail = 'admin@ecommerce.com';
    const adminPassword = 'Admin@123456';
    const adminName = 'Admin User';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('❌ Admin user already exists!');
      console.log(`Email: ${adminEmail}`);
      console.log(`Password: ${adminPassword}`);
      await mongoose.disconnect();
      return;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    // Create admin user
    const adminUser = new User({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });

    await adminUser.save();

    console.log('✅✅✅ ADMIN USER CREATED SUCCESSFULLY! ✅✅✅');
    console.log('\n📧 Admin Credentials:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('\n🔗 Login URL: http://localhost:3000/login');
    console.log('\n📊 Admin Dashboard: http://localhost:3000/admin');
    console.log('\n⚠️  Keep these credentials safe!\n');

    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    await mongoose.disconnect();
  }
};

createAdminUser();
