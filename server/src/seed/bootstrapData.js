import bcrypt from 'bcryptjs';
import Ad from '../models/Ad.js';
import User from '../models/User.js';

export const ensureSeedData = async () => {
  const userCount = await User.countDocuments();
  if (userCount > 0) {
    return;
  }

  const password = await bcrypt.hash('password123', 10);

  const admin = await User.create({
    fullName: 'Market Admin',
    email: 'admin@liberiamarket.lr',
    password,
    isAdmin: true,
    isVerifiedSeller: true,
    location: 'Monrovia',
  });

  const seller = await User.create({
    fullName: 'Kollie Motors',
    email: 'seller@liberiamarket.lr',
    phone: '+231775000001',
    password,
    isVerifiedSeller: true,
    location: 'Buchanan',
  });

  await Ad.insertMany([
    {
      title: 'Toyota Corolla 2016 - Good Condition',
      price: 7800,
      location: 'Monrovia',
      category: 'Cars',
      description: 'Clean interior, low fuel consumption, and updated service records.',
      images: ['https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=800&q=80'],
      seller: seller._id,
      status: 'approved',
      isPromoted: true,
      promotedUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    {
      title: '2 Bedroom Apartment for Rent',
      price: 450,
      location: 'Gbarnga',
      category: 'Real Estate',
      description: 'Spacious apartment close to market area, includes water tank and generator access.',
      images: ['https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80'],
      seller: seller._id,
      status: 'approved',
    },
  ]);

  console.log('Seeded default users and sample listings');
  console.log('Admin login: admin@liberiamarket.lr / password123');
};
