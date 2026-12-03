require('dotenv').config();

const createApp = require('./presentation/app');

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('PORT debe ser un número entero entre 1 y 65535.');
  process.exit(1);
}

const app = createApp();

app.listen(port, '0.0.0.0', () => {
  console.log(`Biblioteca API listening on port ${port}.`);
});
