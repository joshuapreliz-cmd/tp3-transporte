const express = require("express");
const cors = require("cors");
const pool = require("./db/index");

require("dotenv").config();

const app = express();
const authRoutes = require("./routes/auth");
const viajesRoutes = require("./routes/viajes");
const reservasRoutes = require("./routes/reservas");

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use("/api/auth", authRoutes);
app.use("/api/viajes", viajesRoutes);
app.use("/api/reservas", reservasRoutes);

app.get("/", async (req, res) => {

    try {

        const result = await pool.query("SELECT NOW()");

        res.json({
            mensaje: "Servidor funcionando",
            fecha: result.rows[0]
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error en el servidor"
        });

    }

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});