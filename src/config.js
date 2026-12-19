// ===== Configuração da fazenda =====
// Para levar o app para outra fazenda, troque só este arquivo (e os dados iniciais).

export const firebaseConfig = {
  apiKey: "AIzaSyADkXVbz8SkdJnxfQIsIVUFZsD63swXq8Q",
  authDomain: "spilka-estoque.firebaseapp.com",
  projectId: "spilka-estoque",
  storageBucket: "spilka-estoque.firebasestorage.app",
  messagingSenderId: "1034193684367",
  appId: "1:1034193684367:web:a7405435f288af94622dfa"
};

export const FAZENDA = {
  nome: "Spilka Agronegócios",
  local: "Conceição do Araguaia – PA",
  proprietario: "Mateus e Murilo Spilka",
  responsavel: "Eng. Agr. Fernando Ferreira Saturnino – AgroSatur Consultoria"
};

// E-mail do administrador principal (tem acesso total e cadastra os demais usuários)
// Chave pública de notificações web (Firebase > Cloud Messaging > Configurações da Web > Par de chaves). Vazia até ser configurada.
export const VAPID_KEY = 'BO5ypKbbGs_WKwbWLMcpk-pnRZbanJvoFZrWGyZbl_nuT12Gm7QMx7ZBqEp8mL-g43NpUN8_yE5e8D7qx62soFI';

export const ADMIN_EMAIL = "agrosaturconsultoria@gmail.com";
