const pool = require("../db/index");

const crearReserva = async (req, res) => {

    const client = await pool.connect();

    try {

        const {
            id_usuario,
            id_viaje,
            cantidad_asientos
        } = req.body;

        await client.query("BEGIN");

        const viajeResult = await client.query(
            `
            SELECT *
            FROM viajes
            WHERE id = $1
            FOR UPDATE
            `,
            [id_viaje]
        );

        const viaje = viajeResult.rows[0];

        if (!viaje) {

            await client.query("ROLLBACK");

            return res.status(404).json({
                error: "Viaje no encontrado"
            });

        }

        if (viaje.asientos_disponibles < cantidad_asientos) {

            await client.query("ROLLBACK");

            return res.status(400).json({
                error: "No hay asientos disponibles"
            });

        }

        await client.query(
            `
            INSERT INTO reservas
            (id_usuario, id_viaje, cantidad_asientos)
            VALUES ($1, $2, $3)
            `,
            [id_usuario, id_viaje, cantidad_asientos]
        );

        await client.query(
            `
            UPDATE viajes
            SET asientos_disponibles =
                asientos_disponibles - $1
            WHERE id = $2
            `,
            [cantidad_asientos, id_viaje]
        );

        await client.query("COMMIT");

        res.json({
            mensaje: "Reserva realizada correctamente"
        });

    } catch (error) {

        await client.query("ROLLBACK");

        console.log(error);

        res.status(500).json({
            error: "Error creando reserva"
        });

    } finally {

        client.release();

    }

};

module.exports = {
    crearReserva
};