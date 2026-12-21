# ADR-004: Entrega del formulario de contacto

- **Estado:** Propuesta. La maqueta implementa la opción A.
- **Fecha:** 2026-12-15

## Contexto

El sitio atiende a dos públicos (empleo y freelance) y necesita un contacto con dos motivos:
"Tengo un proyecto" y "Oportunidad laboral". Hoy no hay backend ni servicio de correo contratado.

## Opciones consideradas

- **A. `mailto:` con asunto y cuerpo armados según el motivo.** Sin servidor, sin claves, sin spam. Depende de que la persona tenga un cliente de correo configurado y no deja registro del mensaje.
- **B. Server action que envía el correo con un servicio transaccional.** Entrega confiable y registro, pero requiere elegir proveedor, guardar una clave en variables de entorno y agregar protección contra spam.
- **C. Servicio de formularios externo.** Rápido de montar; suma un tercero que recibe datos personales.

## Decisión propuesta

Empezar con **A** y dejar el formulario preparado para **B**: la validación y el armado del mensaje están separados del envío.
Pasar a B cuando se decida el proveedor. No se guarda ninguna credencial en el repo.

## Consecuencias

- El correo de destino se configura con `NEXT_PUBLIC_CONTACT_EMAIL` y no está en el código. Sin esa variable, la maqueta avisa y no arma el enlace.
- Como respaldo, la página ofrece copiar el mensaje al portapapeles.
- La opción B agregará secretos de servidor y limitación de envíos; se documentará en su propio ADR.
