const { registrarDomicilio } = require("../mercadolibre/mercadolibreDomicilio");

describe("TDD - Caso por Caso: Registro de Domicilio", () => {
    
    // TC-008
    test("TC-008: Registro de domicilio exitoso redirige a un google maps", () => {
        const domicilioValido = { 
            nombreApellido: "Carlos Mendoza", 
            telefono: "51966123456", 
            direccion: "Jr. Asamblea 123" 
        };
        const resultado = registrarDomicilio(domicilioValido);
        
        expect(resultado.exito).toBe(true);
        expect(resultado.urlRedireccion).toContain("maps.google.com"); // Verifica la redirección a Maps
    });

    // TC-009
    test("TC-009: Número de teléfono incorrecto (vacío) devuelve mensaje esperado", () => {
        const domicilioSinTelefono = { nombreApellido: "Carlos Mendoza", telefono: "", direccion: "Jr. Asamblea 123" };
        const resultado = registrarDomicilio(domicilioSinTelefono);
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("debes ingresar numero de teléfono");
    });

    // TC-010
    test("TC-010: Nombre y apellido incorrecto (vacío) devuelve mensaje esperado", () => {
        const domicilioSinNombre = { nombreApellido: "", telefono: "51966123456", direccion: "Jr. Asamblea 123" };
        const resultado = registrarDomicilio(domicilioSinNombre);
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("debes ingresar nombre y apellido");
    });

    // TC-011
    test("TC-011: Formato incorrecto con espacios (Edge case) devuelve mensaje instructivo", () => {
        const domicilioConEspacios = { nombreApellido: "Carlos Mendoza", telefono: "51 966 123 456", direccion: "Jr. Asamblea 123" };
        const resultado = registrarDomicilio(domicilioConEspacios);
        expect(resultado.exito).toBe(false);
        expect(resultado.mensaje).toBe("ingresa un telefono (cod. area + numero, sin espacios)");
    });
});