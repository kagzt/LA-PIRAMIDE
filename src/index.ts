import express, { Request, Response } from 'express';
import path from 'path';
import { getConnection, dbConfig } from './dbConfig'; // Importa la configuración de la base de datos
import oracledb from 'oracledb'; // Importa el módulo oracledb

const app = express();
const PORT = 3000;

// Middleware para manejar JSON
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Ruta de prueba
app.get('/api', (req: Request, res: Response) => {
    res.send('¡Hola desde el backend con Node.js y TypeScript!');
});


// Ruta para agregar un usuario a la base de datos
app.post('/api/usuarios', async (req: Request, res: Response) => {
    const { usuario } = req.body; // Extraemos el usuario del usuario desde el cuerpo de la solicitud
    const { correoelectronico } = req.body; // Extraemos el usuario del usuario desde el cuerpo de la solicitud
    const { pass } = req.body; // Extraemos el usuario del usuario desde el cuerpo de la solicitud

    if (!usuario) {
        return res.status(400).send('El usuario es obligatorio');
    }

    let connection;
    try {
        // Conectarse a la base de datos
        connection = await getConnection();
        console.log('Conexión exitosa a Oracle'); // Log de conexión

        // Log de los detalles de la conexión utilizando la configuración
        const connectionDetails = {
            user: dbConfig.user, // Usuario de la base de datos desde la configuración
            host: dbConfig.connectString.split(':')[0], // Obtener host desde la cadena de conexión
            port: dbConfig.connectString.split(':')[1]?.split('/')[0], // Obtener puerto desde la cadena de conexión
            database: dbConfig.connectString.split('/')[1], // Obtener usuario de la base de datos
        };

        console.log('Conexión utilizando los siguientes detalles:', connectionDetails);

        // Sentencia SQL que se va a ejecutar
        const sql = `INSERT INTO SYSTEM.USUARIOS (USUARIO,CORREO, PASS) VALUES (:usuario, :correoelectronico, :pass)`;
        console.log('Ejecutando sentencia SQL:', sql); // Log de la sentencia
        console.log('Parámetros:', { usuario, correoelectronico });

        // Insertar el nuevo usuario en la tabla
        const insertResult = await connection.execute(
            sql,
            [usuario, correoelectronico, pass],
            { autoCommit: true }
        );

        // Log del resultado de la inserción
        console.log('Resultado de la inserción:', insertResult);

        // Respuesta al cliente
        res.status(201).send({ message: 'Usuario agregado' });
    } catch (error: unknown) {
        console.error('Error al agregar usuario:', error);

        // Asegúrate de que error sea una instancia de Error
        if (error instanceof Error) {
            // Log detallado del error
            console.error('Error detallado:', error.message, error.stack);
            res.status(500).send('Error interno del servidor');
        } else {
            // Si no es una instancia de Error, enviar un mensaje genérico
            console.error('Error desconocido', error);
            res.status(500).send('Error desconocido');
        }
    } finally {
        if (connection) {
            try {
                await connection.close(); // Cerrar la conexión
                console.log('Conexión cerrada'); // Log de cierre de conexión
            } catch (error) {
                console.error('Error al cerrar la conexión:', error);
            }
        }
    }
});


// Asegúrate de que app.listen se esté utilizando correctamente
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
