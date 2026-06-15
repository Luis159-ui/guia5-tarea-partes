const registrarTarjeta = (tarjeta, listaNegraTarjetas) => {
    if (listaNegraTarjetas.includes(tarjeta.numero)) {
        return { exito: false, mensaje: "no puedes pagar con esta tarjeta" };
    }
    return { exito: true };
};

module.exports = { registrarTarjeta };