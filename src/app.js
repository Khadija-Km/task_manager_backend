const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss');
const rateLimit = require('express-rate-limit');
const usersRoute = require('./routes/usersRoutes');
const helmet = require('helmet');
const tasksRoute = require('./routes/tasksRoute');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log('Connexion à MongoDB échouée !', error));


const app = express();
app.use(helmet());
app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use((req, res, next)=>{
  const{sanitize}=mongoSanitize;
  if(req.body)sanitize(req.body);
  if(req.query)sanitize(req.query);
  if(req.params)sanitize(req.params);
  next();
});

app.use((req, res, next)=>{
  const sanitize =(obj)=>{
    for(let key in obj){
      if(typeof obj[key]==='string')obj[key]=xss(obj[key]);
    }
  };
  if(req.body)sanitize(req.body);
  if(req.query)sanitize(req.query);
  if(req.params)sanitize(req.params);
  next();
});

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:5,
  message:"trop de requetes, veuillez ressayer plus tard",
  standardHeaders:true,
  legacyHeaders:false
});
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max:5
});


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log('Connexion à MongoDB échouée !', error));

app.use(globalLimiter);  
app.use('/api/tasks', tasksRoute); 
app.get('/', (req, res) => {
  res.send("Bienvenue sur l'API Tasks !");
});
app.use('/api/auth', loginLimiter, usersRoute);

app.use((req, res) => { res.status(404).json({ message: "Ressource non trouvée" }); });

module.exports = app;