# Reglas del robot

- Toda actualización aprobada se aplica de inmediato y se fuerza: no se espera a que el robot esté desocupado.
- El Asesor (2.apk) revisa cambios cada minuto (`"s": 61` en `assets/act.json`) y aplica la versión nueva apenas la baja.
- Las actualizaciones normales salen firmadas desde la Mac (llave ECDSA de `assets/act.json`) y se publican en rpads.co.
