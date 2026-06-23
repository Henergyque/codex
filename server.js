const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir les fichiers statiques depuis la racine
app.use(express.static(path.join(__dirname)));

// Servir les fichiers statiques du dossier ui_kits/codex sans préfixe
app.use(express.static(path.join(__dirname, 'ui_kits', 'codex')));

// Route par défaut → serve l'index.html du Codex
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'ui_kits', 'codex', 'index.html'));
});

// Fallback pour les autres routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'ui_kits', 'codex', 'index.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Codex de Résurrection est lancé sur http://localhost:${PORT}`);
});
