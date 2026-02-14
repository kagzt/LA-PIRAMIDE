"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const dbConfig_1 = require("./dbConfig"); // Importa la función para la conexión Oracle
const oracledb_1 = __importDefault(require("oracledb")); // Importa el módulo oracledb
const app = (0, express_1.default)();
const PORT = 3000;
// Middleware para manejar JSON
app.use(express_1.default.json());
// Servir archivos estáticos del frontend
app.use(express_1.default.static(path_1.default.join(__dirname, '../frontend')));
// Ruta de prueba
app.get('/api', (req, res) => {
    res.send('¡Hola desde el backend con Node.js y TypeScript!');
});
// Ruta para probar la conexión a Oracle
app.get('/oracle-test', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Obtén la conexión a Oracle
        const connection = yield (0, dbConfig_1.getConnection)();
        // Realiza una consulta simple a la base de datos
        const result = yield connection.execute(`SELECT '¡Conexión exitosa a Oracle!' AS mensaje FROM DUAL`);
        // Responde con el resultado de la consulta
        res.json(result.rows);
        // Cierra la conexión
        yield connection.close();
    }
    catch (error) {
        console.error('Error al conectar con Oracle:', error);
        res.status(500).send('Error al conectar con Oracle');
    }
}));
// Ruta para agregar un usuario a la base de datos
app.post('/api/usuarios', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { nombre } = req.body; // Extraemos el nombre del usuario desde el cuerpo de la solicitud
    if (!nombre) {
        return res.status(400).send('El nombre es obligatorio');
    }
    let connection;
    try {
        // Conectarse a la base de datos
        connection = yield (0, dbConfig_1.getConnection)();
        // Insertar el nuevo usuario en la tabla y obtener el id insertado
        const result = yield connection.execute(`INSERT INTO system.usuarios (nombre) VALUES (:nombre) RETURNING id INTO :id`, [nombre, { type: oracledb_1.default.NUMBER, dir: oracledb_1.default.BIND_OUT, val: null }], // Usamos BIND_OUT para obtener el ID
        { autoCommit: true } // Confirmamos la transacción automáticamente
        );
        // El ID insertado está en result.outBinds.id
        const userId = result.outBinds.id[0]; // Aseguramos el tipo y accedemos al ID insertado
        res.status(201).send({ message: 'Usuario agregado', userId });
    }
    catch (error) {
        console.error('Error al agregar usuario:', error);
        res.status(500).send('Error interno del servidor');
    }
    finally {
        if (connection) {
            try {
                yield connection.close(); // Cerrar la conexión
            }
            catch (error) {
                console.error('Error al cerrar la conexión:', error);
            }
        }
    }
}));
// Asegúrate de que app.listen se esté utilizando correctamente
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
