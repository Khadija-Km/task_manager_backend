const mongoose = require('mongoose');

const tasksSchema = new mongoose.Schema({
  titre: {    type: String,equired: true},
  description: {type: String,default: null},
  statut: {type: String,enum: ["À faire", "En cours", "Terminé"],default: "À faire"},
  date_creation: {type: Date,default: Date.now}
});

module.exports = mongoose.model('tasks', tasksSchema);
