const Tasks = require('../models/tasksModel');

exports.getTasks = (req, res) => {
  Tasks.find()
    .then(tasks => res.status(200).json(tasks))
    .catch(error => res.status(400).json({ error }));
};


exports.getOneTasks = (req, res) => {
  Tasks.findById(req.params.id)
    .then(task => {
      if (!task) {
        return res.status(404).json({ message: "Tâche non trouvée !" });
      }
      res.status(200).json(task);
    })
    .catch(error => res.status(400).json({ error }));
};


exports.postTasks = (req, res) => {
  const task = new Tasks({
    ...req.body
  });

  task.save()
    .then(() => res.status(201).json({ message: "Tâche créée avec succès !" }))
    .catch(error => res.status(400).json({ error }));
};


exports.putTasks = (req, res) => {
  Tasks.updateOne(
    { _id: req.params.id },
    { ...req.body }
  )
    .then(result => {
      if (result.matchedCount === 0) {
        return res.status(404).json({ message: "Tâche non trouvée !" });
      }
      res.status(200).json({ message: "Tâche mise à jour avec succès !" });
    })
    .catch(error => res.status(400).json({ error }));
};


exports.deleteTasks = (req, res) => {
  Tasks.deleteOne({ _id: req.params.id })
    .then(result => {
      if (result.deletedCount === 0) {
        return res.status(404).json({ message: "Tâche non trouvée !" });
      }
      res.status(200).json({ message: "Tâche supprimée avec succès !" });
    })
    .catch(error => res.status(400).json({ error }));
};
