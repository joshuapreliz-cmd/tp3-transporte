const pool = require("../db/index");

const obtenerViajes = async (req, res) => {

    try {

        const result = await pool.query(`
            SELECT
                viajes.*,
                rutas.origen,
                rutas.destino,
                colectivos.modelo
            FROM viajes
            JOIN rutas
                ON viajes.id_ruta = rutas.id
            JOIN colectivos
                ON viajes.id_colectivo = colectivos.id
            ORDER BY fecha_salida
        `);

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error obteniendo viajes"
        });

    }

};

module.exports = {
    obtenerViajes
};