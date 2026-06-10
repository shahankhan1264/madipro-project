require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Coupon = require('./models/Coupon');

const products = [
  { name: 'Paracetamol 500mg', brand: 'Cipla', category: 'Medicines', price: 32, mrp: 45, description: 'Effective pain reliever and fever reducer. Suitable for adults and children above 12 years.', dosage: '1-2 tablets every 4-6 hours', prescription: false, inStock: true, stock: 500 },
  { name: 'Vitamin D3 60K IU', brand: 'Sun Pharma', category: 'Medicines', price: 180, mrp: 220, description: 'Weekly vitamin D3 supplement for bone health and immunity.', dosage: '1 capsule weekly', prescription: false, inStock: true, stock: 200 },
  { name: 'Cough Syrup 100ml', brand: 'Benadryl', category: 'Medicines', price: 95, mrp: 110, description: 'Relieves dry and wet cough. Non-drowsy formula.', dosage: '10ml three times a day', prescription: false, inStock: true, stock: 150 },
  { name: 'Disinfectant Liquid 500ml', brand: 'Dettol', category: 'Personal Care', price: 145, mrp: 175, description: 'Kills 99.9% germs. Safe for skin and surfaces.', dosage: 'Dilute before use', prescription: false, inStock: true, stock: 300 },
  { name: 'Digital Thermometer', brand: 'Omron', category: 'Devices', price: 299, mrp: 450, description: 'Fast and accurate digital thermometer with beep alert.', prescription: false, inStock: true, stock: 80 },
  { name: 'Blood Pressure Monitor', brand: 'Omron', category: 'Devices', price: 1899, mrp: 2500, description: 'Automatic upper arm BP monitor with memory storage.', prescription: false, inStock: true, stock: 40 },
  { name: 'Baby Diaper Rash Cream', brand: 'Himalaya', category: 'Baby Care', price: 120, mrp: 150, description: 'Gentle cream for baby rash relief. Dermatologically tested.', dosage: 'Apply on affected area', prescription: false, inStock: true, stock: 200 },
  { name: 'Hand Sanitizer 500ml', brand: 'Lifebuoy', category: 'Personal Care', price: 99, mrp: 130, description: '70% alcohol-based sanitizer. Kills 99.9% germs instantly.', prescription: false, inStock: false, stock: 0 },
  { name: 'Multivitamin Tablets', brand: 'HealthKart', category: 'Wellness', price: 349, mrp: 499, description: 'Complete daily multivitamin with 23 essential nutrients.', dosage: '1 tablet daily after meals', prescription: false, inStock: true, stock: 120 },
  { name: 'Omega-3 Fish Oil', brand: 'HealthKart', category: 'Wellness', price: 499, mrp: 699, description: 'High-strength omega-3 for heart and brain health.', dosage: '1 capsule daily', prescription: false, inStock: true, stock: 90 },
  { name: 'Azithromycin 500mg', brand: 'Cipla', category: 'Medicines', price: 85, mrp: 120, description: 'Antibiotic for bacterial infections. Prescription required.', dosage: '1 tablet daily for 3 days', prescription: true, inStock: true, stock: 100 },
  { name: 'Baby Lotion 200ml', brand: 'Johnson & Johnson', category: 'Baby Care', price: 175, mrp: 210, description: 'Gentle moisturizing lotion for baby soft skin.', dosage: 'Apply gently after bath', prescription: false, inStock: true, stock: 180 },
];

const coupons = [
  { code: 'MEDI10',   discount: 10, minOrder: 0,   maxUses: 1000, description: '10% off on all orders' },
  { code: 'FIRST20',  discount: 20, minOrder: 200,  maxUses: 500,  description: '20% off on first order above Rs.200' },
  { code: 'HEALTH15', discount: 15, minOrder: 500,  maxUses: 500,  description: '15% off on orders above Rs.500' },
];

const seed = async () => {
  await connectDB();

  await Product.deleteMany();
  await Coupon.deleteMany();
  await User.deleteMany({ role: 'admin' });

  await Product.insertMany(products);
  console.log('Products seeded');

  await Coupon.insertMany(coupons);
  console.log('Coupons seeded');

  await User.create({ name: 'Admin', email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: 'admin', phone: process.env.ADMIN_PHONE || '0000000000' });
  console.log(`Admin user created: ${process.env.ADMIN_EMAIL}`);

  console.log('Seeding complete!');
  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
