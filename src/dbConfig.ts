import oracledb from 'oracledb';

export const dbConfig = {
    user: 'system', // Usuario de tu BD Oracle
    password: 'sakura', // Contraseña de tu BD
    connectString: 'localhost:1521/xe' // Host, puerto y servicio
};

// Inicializa la conexión
export async function getConnection() {
    try {
        const connection = await oracledb.getConnection(dbConfig);
        console.log('Conexión exitosa a Oracle');
        return connection;
    } catch (error) {
        console.error('Error al conectar con Oracle:', error);
        throw error;
    }
}
