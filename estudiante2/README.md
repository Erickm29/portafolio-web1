# Página de Lizeth Alizon Santillan Velasquez

Esta carpeta es tuya. Tu página ya tiene el mismo diseño que el resto del portafolio, solo falta agregar tus actividades. Como pide la guía del proyecto, **sube tus cambios con tu propia cuenta de GitHub** para que tus commits queden registrados.

## 1. Clona el repositorio (solo la primera vez)

```bash
git clone URL_DEL_REPOSITORIO
cd portafolio-web1
git config user.name "Lizeth Alizon Santillan Velasquez"
git config user.email "tu-correo@ejemplo.com"
```

Maycolt debe agregarte como colaboradora del repositorio (Settings > Collaborators) para que puedas hacer `push`.

## 2. Agrega cada actividad

Crea una carpeta por actividad dentro de `estudiante2/actividades/`, numerada por fecha:

```
estudiante2/
├── index.html
└── actividades/
    ├── actividad01-html/
    │   ├── index.html        <- tu trabajo (la vista previa abre este archivo)
    │   └── img/
    │       └── captura.png   <- captura que se ve en la tarjeta
    └── actividad02-css/
        ├── index.html
        ├── css/
        │   └── estilos.css
        └── img/
            └── captura.png
```

- Si la actividad es una página web, copia todos sus archivos (HTML, CSS, JS, imágenes) con rutas relativas, para que funcione en GitHub Pages.
- Si la actividad es un documento (Word o PDF), expórtalo a PDF y pon un `index.html` que lo muestre. Puedes copiar uno de los visores de `estudiante1/actividades` (por ejemplo `actividad03-lenguajes-de-programacion/index.html`) y cambiar el título, la descripción y el nombre del PDF.
- Evita espacios y tildes en los nombres de archivos y carpetas.

## 3. Agrega la tarjeta en tu página

Abre `estudiante2/index.html`. Dentro de la sección de actividades hay un bloque comentado. Cópialo una vez por actividad, quita los `<!--` y `-->`, y cambia:

- `data-unit`: la unidad (`U1` a `U5`), para el filtro.
- `data-month`: el mes de entrega (`08`, `09`, `10`, `11`).
- El número, la fecha, el título, la descripción, las etiquetas y las rutas de la captura y de la vista previa.

Cuando tengas tu primera actividad, borra el aviso "Actividades en preparación".

## 4. Sube tus cambios

```bash
git add estudiante2
git commit -m "Agrega actividad 01 de Lizeth"
git push
```

GitHub Pages se actualiza solo, en uno o dos minutos.
