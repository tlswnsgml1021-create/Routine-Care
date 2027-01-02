importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

// index.html의 firebaseConfig에서 똑같은 값을 복사해 넣어줘!
firebase.initializeApp({
  apiKey: "AIzaSyBJvn6omZyNXKGwhrSIZiqUdZQBtVskqiM",
  authDomain: "my-day-app-dbb10.firebaseapp.com",
  projectId: "my-day-app-dbb10",
  storageBucket: "my-day-app-dbb10.firebasestorage.app",
  messagingSenderId: "1083055464689",
  appId: "1:1083055464689:web:3c97f59b4879e4e1aa4950"
});

// 백그라운드 알림 수신 및 클릭 시 DAYLOG 열기 자동 처리
firebase.messaging();
