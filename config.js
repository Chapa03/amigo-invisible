/* Configuración compartida por index.html y admin.html */
window.AI_CONFIG = {
  familia: "Chaparro",
  evento: { fecha: "24 de diciembre por la noche", fechaCorta: "24 dic · Nochebuena", presupuesto: "15\u00a0€",
            // 24/12/2026 a las 21:00 (hora de España) = 20:00 UTC
            cuando: Date.UTC(2026, 11, 24, 20, 0) },
  firebase: {
    apiKey: "AIzaSyAUuV4NoFsn7dnwEsquWYuGY_7MQby3p5c",
    authDomain: "amigo-invisible-chaparro.firebaseapp.com",
    databaseURL: "https://amigo-invisible-chaparro-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "amigo-invisible-chaparro",
    appId: "1:836853415786:web:2b354c229b69960210af13"
  },
  gente: [["carmeli","Carmeli"],["emilio","Emilio"],["fernando","Fernando"],["lourdes","Lourdes"],["paco","Paco"],
    ["ascen","Ascen"],["katia","Katia"],["adri","Adri"],["bea","Bea"],["chusi","Chusi"],["carlos","Carlos"],
    ["cristian","Cristian"],["david","David"],["valeria","Valeria"]],
  sinFoto: ["valeria"],
  // Otros nombres con los que también se encuentra a cada persona
  alias: { paco: ["Francisco"], ascen: ["Ascensión"], carmeli: ["Carmen"], chusi: ["María Jesús"] }
};
/* Modo real solo en GitHub Pages o en local; en cualquier otro sitio (vista previa) funciona en modo prueba */
window.AI_REAL = /(\.github\.io|^localhost|^127\.0\.0\.1)$/.test(location.hostname) && !/[?&]prueba/.test(location.search);
/* Codificación del sorteo (igual en página y panel) */
window.AI_fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 } return h };
window.AI_decod = (S, id) => { const hex = S.d[id]; if (!hex) return null; let o = ""; for (let k = 0; k < hex.length / 2; k++) o += String.fromCharCode(parseInt(hex.substr(k * 2, 2), 16) ^ (AI_fnv(`${S.salt}|${id}|${k}`) & 255)); return o.trim() };
