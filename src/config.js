// ===== Configuração da fazenda =====
// Para levar o app para outra fazenda, troque só este arquivo (e os dados iniciais).

export const firebaseConfig = {
  // PREENCHER com a configuração do app Web do projeto Firebase "spilka-estoque"
  apiKey: "PREENCHER",
  authDomain: "spilka-estoque.firebaseapp.com",
  projectId: "spilka-estoque",
  storageBucket: "spilka-estoque.firebasestorage.app",
  messagingSenderId: "PREENCHER",
  appId: "PREENCHER"
};

export const FAZENDA = {
  nome: "Spilka Agronegócios",
  local: "Conceição do Araguaia – PA",
  proprietario: "Matheus e Murilo Spilka",
  responsavel: "Eng. Agr. Fernando Ferreira Saturnino – AgroSatur Consultoria"
};

// E-mail do administrador principal (tem acesso total e cadastra os demais usuários)
export const ADMIN_EMAIL = "agrosaturconsultoria@gmail.com";
