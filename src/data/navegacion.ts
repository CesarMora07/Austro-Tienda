export const menuPrincipal = [
    {texto : "Inicio", href:"/"},
    {texto: "Productos", href:"/productos" },
    {texto: "Contactos", href:"/contactos"},
]

export function esActivo(href:string, rutaActual:string): boolean {
    if (href==="/") return rutaActual === "/"

    if (href === "/productos") {
        return (
            rutaActual.startsWith("/productos") ||
            rutaActual.startsWith("/categoria/textiles") ||
            rutaActual.startsWith("/categoria/accesorios") ||
            rutaActual.startsWith("/categoria/joyeria")||
            rutaActual.startsWith("/categoria/ceramica")||
            rutaActual.startsWith("/categoria/gastronomia") ||
            rutaActual.startsWith("/producto/")
        )
    }

    if (href === "/") return rutaActual === "/contactos"

    return rutaActual.startsWith(href);
}
   
