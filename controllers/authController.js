const pool = require("../db/index");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {

    try {

        const { nombre, email, password } = req.body;

        const passwordHash = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `
            INSERT INTO usuarios
            (nombre, email, password_hash)
            VALUES ($1, $2, $3)
            RETURNING *
            `,
            [nombre, email, passwordHash]
        );

        res.json({
            mensaje: "Usuario registrado",
            usuario: result.rows[0]
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error registrando usuario"
        });

    }

};
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const result = await pool.query(
            `
            SELECT * FROM usuarios
            WHERE email = $1
            `,
            [email]
        );

        if (result.rows.length === 0) {

            return res.status(401).json({
                error: "Usuario no encontrado"
            });

        }

        const usuario = result.rows[0];

        const passwordValida = await bcrypt.compare(
            password,
            usuario.password_hash
        );

        if (!passwordValida) {

            return res.status(401).json({
                error: "Password incorrecta"
            });

        }

        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            mensaje: "Login correcto",
            token
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Error en login"
        });

    }

};
module.exports = {
    register,
    login
};