const express = require('express');
const app = express();

app.get('/', (req, res) => {
  console.log('Request received');
  res.send(process.env.MESSAGE || 'Hello from Docker v2');
  console.log('HOST:',req.headers.host,'| Real IP:',req.headers['x-real-ip'])
});

app.listen(3000, () => console.log('Server running on port 3000'));