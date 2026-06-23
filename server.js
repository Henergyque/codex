const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir les fichiers statiques
app.use(express.static(path.join(__dirname)));

// Route par défaut
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'ui_kits', 'codex', 'index.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Codex de Résurrection est lancé sur http://localhost:${PORT}`);
});
