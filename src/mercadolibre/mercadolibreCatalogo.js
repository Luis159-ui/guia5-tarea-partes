const filtrarCatalogo = (productos, criterios) => {
    return productos.filter(prod => {
        if (criterios.descuentoMin !== undefined && prod.descuento < criterios.descuentoMin) return false;
        if (criterios.precioMin !== undefined && prod.precio < criterios.precioMin) return false;
        if (criterios.precioMax !== undefined && prod.precio > criterios.precioMax) return false;
        return true;
    });
};

module.exports = { filtrarCatalogo };
