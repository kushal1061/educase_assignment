const express = require('express');
const { ensureDatabaseExists, initializeDatabase } = require('./config/db');
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use('/', schoolRoutes);
app.get('/', (req, res) => {
  res.send('server is running');
});
async function startServer() {
  try {
    // await ensureDatabaseExists();
    await initializeDatabase();
    app.listen(port, () => {
      console.log('Server running on port' + port);
    });
  } catch (error) {
    console.error('Failed to start server', error.message);
  }
}

startServer();
