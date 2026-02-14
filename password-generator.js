// 1. On importe le module qu'on vient d'installer
const generator = require('generate-password');

// 2. On crée la fonction
function generateRandomPassword() {
    const password = generator.generate({
        length: 10,        // Longueur de 10 caractères
        numbers: true,     // Inclure des chiffres
        symbols: true,     // Inclure des symboles
        uppercase: true    // Inclure des majuscules
    });
    
    console.log("Mot de passe généré :", password);
}

// 3. On appelle la fonction
generateRandomPassword();