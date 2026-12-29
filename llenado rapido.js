// Llena la tabla de registros con datos aleatorios. SOLO PARA PRUEBAS:
// quita su <script> del html cuando la tabla use datos reales.
//
// Desde la consola del navegador: llenarTabla(5) reemplaza las filas por 5 nuevas.

const CANTIDAD_INICIAL = 40;

// Montos mínimos y máximos por categoría
const CATEGORIAS = {
    Variable: {
        Comida: [50, 800],
        Ocio: [80, 1200],
        otros: [150, 1800]
    },
    Fijo: {
        Vivienda: [5000, 10000],
        Servicios: [200, 1500]
    }
};

const formatoMonto = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

function enteroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
    return lista[enteroAleatorio(0, lista.length - 1)];
}

// Fecha dentro de los últimos 90 días
function fechaAleatoria() {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() - enteroAleatorio(0, 89));
    return fecha;
}

function generarRegistros(cantidad) {
    const fechas = Array.from({ length: cantidad }, fechaAleatoria).sort((a, b) => a - b);

    return fechas.map((fecha, i) => {
        const tipo = Math.random() < 0.8 ? "Variable" : "Fijo";
        const categoria = elegir(Object.keys(CATEGORIAS[tipo]));
        const [min, max] = CATEGORIAS[tipo][categoria];
        const monto = enteroAleatorio(min * 100, max * 100) / 100;

        return { id: i + 1, monto, tipo, categoria, fecha };
    });
}

function llenarTabla(cantidad = CANTIDAD_INICIAL) {
    const registros = generarRegistros(cantidad).reverse(); // id descendente

    const filas = registros.map((registro) => {
        const fila = document.createElement("div");
        fila.className = "fila";
        fila.setAttribute("role", "row");

        const valores = [
            registro.id,
            formatoMonto.format(registro.monto),
            registro.tipo,
            registro.categoria,
            registro.fecha.toLocaleDateString("es-MX", { day: "numeric", month: "short" })
        ];

        for (const valor of valores) {
            const celda = document.createElement("div");
            celda.setAttribute("role", "cell");
            celda.textContent = valor;
            fila.append(celda);
        }
        return fila;
    });

    // Total = ingresos - gastos
    const total = registros.reduce(
        (suma, { tipo, monto }) => suma + (tipo === "Fijo" ? monto : monto),
        0
    );

    document.getElementById("cuerpo_registros").replaceChildren(...filas);
    document.getElementById("total").textContent = formatoMonto.format(total);
    document.querySelector(".tabla .contador").textContent = `${cantidad} registros`;
}

llenarTabla();
