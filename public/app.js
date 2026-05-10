const API_URL = "http://localhost:3000/api";

async function register() {

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch(
        `${API_URL}/auth/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre,
                email,
                password
            })
        }
    );

    const data = await response.json();

    alert(data.mensaje || data.error);

}

async function login() {

    const email = document.getElementById("loginEmail").value;

    const password = document.getElementById("loginPassword").value;

    const response = await fetch(
        `${API_URL}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }
    );

    const data = await response.json();

    if (data.token) {

        localStorage.setItem("token", data.token);

        alert("Login correcto");

        obtenerViajes();

    } else {

        alert(data.error);

    }

}

async function obtenerViajes() {

    const response = await fetch(
        `${API_URL}/viajes`
    );

    const viajes = await response.json();

    const contenedor =
        document.getElementById("viajes");

    contenedor.innerHTML = "";

    viajes.forEach(viaje => {

        contenedor.innerHTML += `
            <div class="card">
                <h3>
                    ${viaje.origen}
                    →
                    ${viaje.destino}
                </h3>

                <p>
                    Precio:
                    $${viaje.precio}
                </p>

                <p>
                    Asientos:
                    ${viaje.asientos_disponibles}
                </p>

                <button
                    onclick="reservar(${viaje.id})"
                >
                    Reservar
                </button>
            </div>
        `;

    });

}

async function reservar(idViaje) {

    const response = await fetch(
        `${API_URL}/reservas`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id_usuario: 1,
                id_viaje: idViaje,
                cantidad_asientos: 1
            })
        }
    );

    const data = await response.json();

    alert(data.mensaje || data.error);

    obtenerViajes();

}