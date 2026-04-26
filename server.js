const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Archivos de datos
const DATA_FILE = path.join(__dirname, 'tasks.json');
const GOALS_FILE = path.join(__dirname, 'goals.json');

// Función para leer tareas
function getTasks() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error leyendo archivo de tareas:', error);
    }
    return [];
}

// Función para guardar tareas
function saveTasks(tasks) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error guardando archivo de tareas:', error);
        return false;
    }
}

// Función para leer metas
function getGoals() {
    try {
        if (fs.existsSync(GOALS_FILE)) {
            const data = fs.readFileSync(GOALS_FILE, 'utf8');
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error leyendo archivo de metas:', error);
    }
    return [];
}

// Función para guardar metas
function saveGoals(goals) {
    try {
        fs.writeFileSync(GOALS_FILE, JSON.stringify(goals, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Error guardando archivo de metas:', error);
        return false;
    }
}

// Ruta para obtener todas las tareas
app.get('/api/tasks', (req, res) => {
    const tasks = getTasks();
    res.json(tasks);
});

// Ruta para guardar tareas (reemplaza todas)
app.post('/api/tasks', (req, res) => {
    const tasks = req.body;
    if (saveTasks(tasks)) {
        res.json({ success: true, message: 'Tareas guardadas correctamente' });
    } else {
        res.status(500).json({ success: false, message: 'Error al guardar tareas' });
    }
});

// Ruta para limpiar todas las tareas
app.delete('/api/tasks/clear', (req, res) => {
    if (saveTasks([])) {
        res.json({ success: true, message: 'Todas las tareas han sido eliminadas' });
    } else {
        res.status(500).json({ success: false, message: 'Error al limpiar tareas' });
    }
});

// Rutas para metas SMART
app.get('/api/goals', (req, res) => {
    const goals = getGoals();
    res.json(goals);
});

app.post('/api/goals', (req, res) => {
    const goals = req.body;
    if (saveGoals(goals)) {
        res.json({ success: true, message: 'Metas guardadas correctamente' });
    } else {
        res.status(500).json({ success: false, message: 'Error al guardar metas' });
    }
});

app.delete('/api/goals/clear', (req, res) => {
    if (saveGoals([])) {
        res.json({ success: true, message: 'Todas las metas han sido eliminadas' });
    } else {
        res.status(500).json({ success: false, message: 'Error al limpiar metas' });
    }
});

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Horario-diario.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
    console.log(`Archivo de datos: ${DATA_FILE}`);
});
