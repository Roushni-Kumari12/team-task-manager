require('dotenv').config();
const express = require('express');
const bodyParser = require('express').json;
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
const categoryRoutes = require('./routes/category.routes');
const errorHandler = require('./middleware/error.middleware');

const app = express();
app.use(bodyParser());
app.use('/uploads', express.static('uploads')); // serve local uploads

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/categories', categoryRoutes);

// global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    // Use { force: true } only for dev — it drops tables
    await sequelize.sync(); 
    console.log('DB connected and synced');
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (err) {
    console.error('Failed to start', err);
  }
})();
