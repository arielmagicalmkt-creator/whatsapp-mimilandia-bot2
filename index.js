const venom = require('venom-bot');
const express = require('express');
const app = express();

app.use(express.json());

venom
  .create({
    session: 'mimilandia_session'
  })
  .then((client) => start(client))
  .catch((err) => console.log(err));

function start(client) {
  console.log('Bot conectado y listo.');

  app.post('/send', async (req, res) => {
    const { message } = req.body;

    try {
      await client.sendText('+5491134609050@c.us', message);
      res.json({ status: 'ok', sent: message });
    } catch (e) {
      console.log(e);
      res.status(500).json({ error: 'Error enviando mensaje.' });
    }
  });
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
