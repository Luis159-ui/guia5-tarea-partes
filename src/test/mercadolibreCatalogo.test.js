const { filtrarCatalogo } = require("../mercadolibre/mercadolibreCatalogo");

describe("TDD - Módulo Catálogo (Análisis de Límites)", () => {
    const catalogoMock = [
        { id: 1, nombre: "Audífonos", precio: 160, descuento: 55 },
        { id: 2, nombre: "Mouse", precio: 80, descuento: 20 },
        { id: 3, nombre: "Teclado", precio: 190, descuento: 50 }
    ];

    // TC-012
    test("TC-012: Muestra los productos con filtro de descuento desde 50%", () => {
        const filtrados = filtrarCatalogo(catalogoMock, { descuentoMin: 50 });
        expect(filtrados.length).toBe(2); // Audífonos y Teclado
    });

    // TC-013
    test("TC-013: Muestra los productos con filtro de rango de precios de 150 a 200", () => {
        const filtrados = filtrarCatalogo(catalogoMock, { precioMin: 150, precioMax: 200 });
        expect(filtrados.length).toBe(2); // Audífonos y Teclado
    });
});