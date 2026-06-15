const { registrarTarjeta } = require("../mercadolibre/mercadolibreTarjeta");

describe("TDD - Caso por Caso: Tarjeta de Crédito", () => {
    // TC-014
    test("TC-014: Registro rechazado si la tarjeta se encuentra en lista negra", () => {
        const tarjetaInvalida = { numero: "4557123456789012" };
        const listaNegra = ["4557123456789012"];
        
        const resultado = registrarTarjeta(tarjetaInvalida, listaNegra);
        
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("no puedes pagar con esta tarjeta");
    });
});