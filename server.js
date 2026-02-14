// 1. On importe le module 'http' natif de Node.js
const http = require('http');

// 2. On crée le serveur
const server = http.createServer((req, res) => {
  // On écrit l'en-tête de la réponse (200 = Succès, type HTML)
  res.writeHead(200, { 'Content-Type': 'text/html' });
  
  // On envoie le contenu et on finit la réponse
  res.end('<h1>Hello Node !!!!</h1>\n');
});

// 3. On dit au serveur d'écouter sur le port 3000
server.listen(3000, () => {
  console.log('Serveur lancé ! Ouvre http://localhost:3000 dans ton navigateur');
});