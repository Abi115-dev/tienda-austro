export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
  { texto: "Contacto", href: "/contacto" }
];

export function esActivo(href, rutaActual) {
  if (href === "/") {
    return rutaActual === "/";
  }
  // En /producto/2 o /categoria/ceramica también marcamos "Productos" como activo
  if (
    href === "/productos" &&
    (rutaActual.startsWith("/productos") ||
      rutaActual.startsWith("/producto/") ||
      rutaActual.startsWith("/categoria/"))
  ) {
    return true;
  }
  return rutaActual.startsWith(href);
}