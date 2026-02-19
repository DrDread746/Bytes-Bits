import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from '../server/models/User.js';
import Post from '../server/models/Post.js';

async function seedPosts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    const admin = await User.findOne({ username: 'admin@123' });

    if (!admin) {
      console.log('Admin user not found');
      process.exit(1);
    }

    await Post.deleteMany(); // optional

    await Post.create([
      {
        title: 'Welcome to the Blog',
        body: 'This is the first post.',
        createdBy: admin._id
      },
      {
        title: 'Second Post',
        body: 'Hard-coded content for now.',
        createdBy: admin._id
      }
    ]);

    console.log('Posts created successfully');
    await mongoose.disconnect();
    process.exit(0);

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedPosts();
