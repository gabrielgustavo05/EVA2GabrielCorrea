const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal → sirve el controls4.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'controls4.html'));
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log('');
    console.log('  🏗️  Constructura S4 — Sistema integral v2.0');
    console.log('  ─────────────────────────────────────────────');
    console.log(`  ✅  Servidor corriendo en: http://localhost:${PORT}`);
    console.log('  ⏹️  Para detener el servidor: Ctrl + C');
    console.log('');
});
