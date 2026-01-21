<!-- Copilot instructions for repository-specific coding agents -->
# Instrucciones para agentes de codificación (Copilot)

Propósito
- Proveer contexto mínimo y ejemplos específicos para que un agente AI sea productivo en este repositorio.

Visión general del proyecto
- Proyecto: página estática de demostración de jQuery.
- Archivo principal: index.html — página única que incluye jQuery desde CDN y un script inline.

Arquitectura y flujo de datos
- No hay backend ni build system; es un sitio estático. Los cambios se aplican directamente al DOM en el cliente.
- Flujo típico: el navegador carga `index.html` → se importa jQuery desde CDN → se ejecuta el script inline que registra handlers sobre elementos existentes.

Patrones y convenciones observadas
- jQuery se carga desde Google CDN: use esa misma práctica si agrega dependencias similares.
- Código JS actualmente inline al final de `body`. Si añade más código, preferir colocar archivos en `js/` y referenciarlos desde `index.html`.
- Evitar alterar el orden de carga: primero incluir jQuery, luego cualquier script que lo use.

Ejemplos concretos (extraído de `index.html`)
```js
$(document).ready(function(){
  $("button").click(function(){
    $("h1").text("Texto cambiado con jQuery");
  });
});
```

Cómo probar cambios localmente
- Abrir `index.html` en un navegador (doble clic o servir con un servidor estático). No hay pasos de build.
- Para pruebas rápidas en Windows: `start index.html` desde PowerShell/Terminal abre el archivo en el navegador.

Qué buscar antes de editar
- Si un cambio requiere bibliotecas nuevas, prefiera entregarlas vía CDN y documente la fuente en el PR.
- Mantener interfaz mínima: el proyecto es didáctico; los cambios deben preservar claridad para quien aprende jQuery.

Sugerencias para PRs y commits
- Commits cortos y descriptivos: "Agregar handler para ocultar h1".
- En el cuerpo del PR: explicar por qué se cambia el DOM y cómo comprobar manualmente.

Limitaciones y supuestos detectados
- No hay pruebas automáticas ni CI configurado en el repositorio actual.
- No se encontraron archivos de configuración ni documentación adicional.

Si necesitas más contexto
- Revisa `index.html` para entender cómo se registran handlers y cómo interactúan los elementos.
- Pide al mantenedor dónde preferiría ubicar archivos JS/CSS si se agregan más recursos.

Fin.
