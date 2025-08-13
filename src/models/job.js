const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Job = sequelize.define('Job', {
  // persisted saved jobs (user-saved) or scraped snapshot (optional)
  title: { type: DataTypes.STRING, allowNull: false },
  company: { type: DataTypes.STRING },
  location: { type: DataTypes.STRING },
  url: { type: DataTypes.TEXT, allowNull: false, unique: true },
  source: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
  isApplied: { type: DataTypes.BOOLEAN, defaultValue: false },
  savedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

module.exports = Job;