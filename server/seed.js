// Run once:  cd server && npm run seed
// Creates the demo admin, demo user, categories and sample destinations.
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Category = require('./models/Category');
const Destination = require('./models/Destination');
const Trip = require('./models/Trip');

const img = (seed) => `https://picsum.photos/seed/${seed}/800/500`;

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([User.deleteMany(), Category.deleteMany(), Destination.deleteMany(), Trip.deleteMany()]);

  await User.create([
    { name: 'Admin', email: 'admin@triptales.com', password: 'Admin@123', role: 'admin' },
    { name: 'Demo User', email: 'user@triptales.com', password: 'User@123', role: 'user' },
  ]);

  const [mountains, cities, hills, heritage] = await Category.create([
    { name: 'Mountains', description: 'High peaks, valleys and glaciers' },
    { name: 'Cities', description: 'Food, culture and city life' },
    { name: 'Hill Stations', description: 'Cool weather and forest views' },
    { name: 'Heritage', description: 'Forts, mosques and old towns' },
  ]);

  await Destination.create([
    {
      name: 'Hunza', region: 'Gilgit-Baltistan', category: mountains._id, image: img('hunza'), estimatedCost: 9000,
      description: 'A famous valley in Gilgit-Baltistan known for apricot blossoms, old forts and views of Rakaposhi and Ultar Sar.',
      attractions: ['Baltit Fort', 'Attabad Lake', 'Passu Cones', 'Eagle’s Nest'],
      activities: ['Fort visit', 'Boating at Attabad Lake', 'Photography', 'Local food tour'],
    },
    {
      name: 'Skardu', region: 'Gilgit-Baltistan', category: mountains._id, image: img('skardu'), estimatedCost: 10000,
      description: 'The gateway to K2 and the Karakoram, with lakes, cold deserts and high-altitude trekking routes.',
      attractions: ['Shangrila Resort', 'Deosai National Park', 'Shigar Fort', 'Katpana Cold Desert'],
      activities: ['Trekking', 'Jeep safari at Deosai', 'Camping', 'Lake visit'],
    },
    {
      name: 'Murree', region: 'Punjab', category: hills._id, image: img('murree'), estimatedCost: 6000,
      description: 'A popular hill station close to Islamabad with pine forests, cool weather and a busy Mall Road.',
      attractions: ['Mall Road', 'Patriata Chair Lift', 'Pindi Point', 'Kashmir Point'],
      activities: ['Chair lift ride', 'Walk on Mall Road', 'Picnic', 'Snow viewing in winter'],
    },
    {
      name: 'Lahore', region: 'Punjab', category: cities._id, image: img('lahore'), estimatedCost: 7000,
      description: 'The cultural heart of Pakistan with Mughal monuments, lively bazaars and some of the best food in the country.',
      attractions: ['Badshahi Mosque', 'Lahore Fort', 'Shalimar Gardens', 'Walled City'],
      activities: ['Heritage walk', 'Food street visit', 'Shopping in Anarkali', 'Wagah border ceremony'],
    },
    {
      name: 'Swat Valley', region: 'Khyber Pakhtunkhwa', category: hills._id, image: img('swat'), estimatedCost: 7500,
      description: 'Green meadows, rivers and waterfalls, often called the Switzerland of Pakistan.',
      attractions: ['Malam Jabba', 'Mahodand Lake', 'Kalam', 'Fizagat Park'],
      activities: ['River rafting', 'Cable car ride', 'Hiking', 'Boating'],
    },
    {
      name: 'Mohenjo-daro', region: 'Sindh', category: heritage._id, image: img('mohenjodaro'), estimatedCost: 5500,
      description: 'The remains of one of the oldest city planning systems in the world, from the Indus Valley Civilization.',
      attractions: ['Great Bath', 'Stupa Mound', 'Museum'],
      activities: ['Guided site tour', 'Museum visit', 'Photography'],
    },
  ]);

  console.log('Seed complete.');
  console.log('Admin: admin@triptales.com / Admin@123');
  console.log('User : user@triptales.com / User@123');
  await mongoose.disconnect();
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
