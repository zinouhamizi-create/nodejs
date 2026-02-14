const nodemailer = require('nodemailer');

// 1. Créer le transporteur (Le facteur)
// ATTENTION : Pour Gmail, le mot de passe n'est pas ton mot de passe habituel !
// Tu dois créer un "Mot de passe d'application" dans les paramètres Google.
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'TON_EMAIL@gmail.com',   // ⚠️ Remplace ceci
    pass: 'TON_MOT_DE_PASSE_APP'   // ⚠️ Remplace ceci
  }
});

// 2. Définir le mail
const mailOptions = {
  from: 'TON_EMAIL@gmail.com',
  to: 'TON_EMAIL@gmail.com', // Envoie-le à toi-même pour tester
  subject: 'Test Node.js',
  text: 'Ceci est un test envoyé depuis mon script Node.js !'
};

// 3. Envoyer
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log('Erreur :', error);
  } else {
    console.log('Email envoyé : ' + info.response);
  }
});