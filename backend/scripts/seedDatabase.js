const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { projects, skills, contacts } = require('../data/seedData');

// Load environment variables
dotenv.config();

// Import models
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Contact = require('../models/Contact');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/suhail-portfolio';

async function seedDatabase() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully');

    // Clear existing data
    console.log('🧹 Clearing existing data...');
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Contact.deleteMany({});
    console.log('✅ Existing data cleared');

    // Seed projects
    console.log('📁 Seeding projects...');
    const createdProjects = await Project.insertMany(projects);
    console.log(`✅ ${createdProjects.length} projects created`);

    // Seed skills
    console.log('🛠️ Seeding skills...');
    const createdSkills = await Skill.insertMany(skills);
    console.log(`✅ ${createdSkills.length} skills created`);

    // Seed contacts
    console.log('📧 Seeding contacts...');
    const createdContacts = await Contact.insertMany(contacts);
    console.log(`✅ ${createdContacts.length} contacts created`);

    console.log('\n🎉 Database seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Projects: ${createdProjects.length}`);
    console.log(`   - Skills: ${createdSkills.length}`);
    console.log(`   - Contacts: ${createdContacts.length}`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

// Run the seeder
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
