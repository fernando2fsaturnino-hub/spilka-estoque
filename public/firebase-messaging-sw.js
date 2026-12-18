// Service worker das notificações push (recebe o aviso com o app fechado).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey":"AIzaSyADkXVbz8SkdJnxfQIsIVUFZsD63swXq8Q","authDomain":"spilka-estoque.firebaseapp.com","projectId":"spilka-estoque","storageBucket":"spilka-estoque.firebasestorage.app","messagingSenderId":"1034193684367","appId":"1:1034193684367:web:a7405435f288af94622dfa"});
firebase.messaging();
