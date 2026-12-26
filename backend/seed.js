require('dotenv').config();

const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = require('./projects.json');

async function seedProjects() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('MongoDB connected');

    for (const project of projects) {
      await Project.findOneAndUpdate(
        { githubUrl: project.githubUrl },
        project,
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true
        }
      );

      console.log(`Added/updated: ${project.title}`);
    }

    console.log('Projects seeded successfully');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
}

seedProjects();
