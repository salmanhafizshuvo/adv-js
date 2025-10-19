require('dotenv').config();
const { connectToDatabase } = require('./config/db');
const User = require('./models/User');
const FoodItem = require('./models/FoodItem');
const Course = require('./models/Course');
const mongoose = require('mongoose');
const { ROLES } = require('./utils/roles');

async function run() {
  await connectToDatabase(process.env.MONGO_URI);

  await Promise.all([
    User.deleteMany({}),
    FoodItem.deleteMany({}),
    Course.deleteMany({}),
  ]);

  const users = await User.create([
    { name: 'Admin User', email: 'admin@bubt.edu', password: 'admin123', role: ROLES.ADMIN },
    { name: 'Staff User', email: 'staff@bubt.edu', password: 'staff123', role: ROLES.STAFF },
    { name: 'Student One', email: 'student1@bubt.edu', password: 'student123', role: ROLES.STUDENT },
  ]);

  const foods = await FoodItem.create([
    { name: 'Chicken Biriyani', price: 180, image: 'https://picsum.photos/seed/biryani/300/200' },
    { name: 'Beef Tehari', price: 220, image: 'https://picsum.photos/seed/tehari/300/200' },
    { name: 'Fried Rice', price: 160, image: 'https://picsum.photos/seed/friedrice/300/200' },
  ]);

  const courses = await Course.create([
    { code: 'CSE101', title: 'Introduction to Computing', description: 'Basics of computing for CSE.' },
    { code: 'CSE215', title: 'Data Structures', description: 'Core data structures.' },
    { code: 'CSE225', title: 'Algorithms', description: 'Algorithm design & analysis.' },
  ]);

  console.log('Seeded:', { users: users.length, foods: foods.length, courses: courses.length });
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
