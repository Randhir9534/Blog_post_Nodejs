const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  isVerified: { type: Boolean, default: false },
  profilePic: String,
  bio: String,
},{timestamps:true,versionKey:false});

module.exports = mongoose.model('User', userSchema);
