# La Chilanga Papa

PWA para clientes, cocina y repartidores, más APK única de Admin (Capacitor Android) con impresión automática ESC/POS 58 mm por Bluetooth Clásico. Todo sobre herramientas gratuitas (Firebase Spark + GitHub Pages + GitHub Actions). Ver configuración completa en `SETUP.md`.

```text
index.html                  PWA del cliente (menú, armado, GPS 1 km, cola offline)
admin.html                  Portal por roles (Admin, Cocina por estación, Repartidor) y raíz de la APK
admin.webmanifest           Manifiesto PWA del portal
manifest.webmanifest        Manifiesto PWA del cliente
sw.js                       Service Worker (caché estático y SDK Firebase)
firestore.rules             Reglas de seguridad por rol (pedidos, usuarios, config)
SETUP.md                    Guía de Firebase, roles, APK y firma fija
capacitor.config.json       Configuración Capacitor (com.chilangapapa.admin)
package.json                Scripts www / android / sync
.github/workflows/apk.yml   Compilación automática Release firmada con GitHub Secrets
assets/lcp_icon.png          Ícono oficial de la APK
native/                     Plugin Bluetooth Clásico (BtPrinterPlugin, HubService, MainActivity)
scripts/                    Empaquetado www.js (solo admin.html) y android.js (ícono, permisos, versionCode)
css/                        Estilos (main, order, theme-dark, track, admin)
js/                         Lógica (config, util, location, catalog, store, cart, templates, ui, track, print, privacy, pwa, main, admin)
img/                        Imágenes del menú, marca e íconos SVG
```
