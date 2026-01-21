const http = require('http');
require('dotenv').config();
const app = require('./src/app');

const port = process.env.PORT || 5000;  
app.set('port', port);

const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});