require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Record = require('./src/models/Record');
const bcrypt = require('bcryptjs');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding');

    await User.deleteMany();
    await Record.deleteMany();

    const hashedPassword = await bcrypt.hash('password123', 12);

    const users = await User.insertMany([
      { name: 'Admin User', email: 'admin@test.com', password: hashedPassword, role: 'admin' },
      { name: 'Analyst User', email: 'analyst@test.com', password: hashedPassword, role: 'analyst' },
      { name: 'Viewer User', email: 'viewer@test.com', password: hashedPassword, role: 'viewer' }
    ]);

    console.log('Users Seeded');

    const adminId = users[0]._id;

    await Record.insertMany([
      { userId: adminId, amount: 5000, type: 'income', category: 'Salary', date: new Date('2023-10-01'), notes: 'October Salary' },
      { userId: adminId, amount: 200, type: 'expense', category: 'Food', date: new Date('2023-10-05'), notes: 'Groceries' },
      { userId: adminId, amount: 1500, type: 'income', category: 'Bonus', date: new Date('2023-10-15'), notes: 'Q3 Bonus' },
      { userId: adminId, amount: 50, type: 'expense', category: 'Transport', date: new Date('2023-10-20'), notes: 'Gas' },
    ]);

    console.log('Records Seeded');

    process.exit();
  } catch (error) {
    console.error('Error Seeding DB', error);
    process.exit(1);
  }
};

seedDB();
