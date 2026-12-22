# Capturas de aplicaciones

Guarda aquí las capturas de cada app, por ejemplo:

```
public/images/screenshots/lighterpc/inicio.png
public/images/screenshots/lighterpc/limpieza.png
```

Luego añádelas al campo `screenshots` de la app en `src/data/apps.ts`:

```ts
screenshots: [
  {
    src: "/images/screenshots/lighterpc/inicio.png",
    alt: { es: "Pantalla principal de LighterPC", en: "LighterPC main screen" },
  },
],
```

La sección de capturas solo se muestra si la app tiene al menos una imagen.
