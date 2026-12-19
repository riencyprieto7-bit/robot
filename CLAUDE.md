# Reglas del robot

- Toda actualización aprobada se aplica de inmediato y se fuerza: no se espera a que el robot esté desocupado.
- Los dos robots (1.apk Ventas y 2.apk Asesor) revisan cambios cada minuto (`"s": 61` en `assets/act.json`) y aplican la versión nueva apenas la bajan.
- Las actualizaciones de contenido salen firmadas desde la Mac (llave ECDSA de `assets/act.json`) y se publican en rpads.co.

## Versiones en los instaladores

- Los instaladores llevan como base la última versión publicada desde la Mac (Asesor 29 + gorro, Ventas 27). Si la base fuera más vieja, el robot baja la de rpads.co apenas abre y reemplaza lo que traiga el instalador (así se perdió el gorro la primera vez).
- La próxima versión que salga desde la Mac (Asesor 30 o más) reemplaza a esta: debe traer el gorro para que no se pierda.

## Pendiente cuando se prenda la Mac

- Los instaladores actuales (dic 2026) están firmados con una llave temporal, no con la de la Mac.
- Volver a sacar 1.apk y 2.apk desde la Mac con su llave, incluyendo: revisión cada 61 s, aplicar sin esperar a que esté desocupado, y el gorro navideño del Asesor.
- Ese cambio pide desinstalar y reinstalar en cada pantalla una vez.
