document.getElementById('fetch-data').addEventListener('click', async () => {
    try {
        const response = await fetch('http://localhost:3000');
        const data = await response.text();
        document.getElementById('response').textContent = data;
    } catch (error) {
        console.error('Error al obtener datos:', error);
    }
});
