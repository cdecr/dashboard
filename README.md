# Casa de las Estrellas - Admissions 2026-2027

Esta carpeta contiene la nueva arquitectura en un solo repositorio para GitHub Pages.

## Archivos principales

- `index.html`: entrada general.
- `forms.html`: app pública única para todos los formularios.
- `admin.html`: dashboard interno.
- `forms.js`: motor dinámico de formularios.
- `admin.js`: dashboard interno.
- `auth.js`: validación de tokens y PIN interno.
- `sync-config.js`: configuración de Apps Script, año lectivo y acceso.
- `catalogs.js`: catálogos de grados, idiomas, documentos, estados y emails.
- `translations.js`: textos español/inglés.
- `ins-catalogs.js`: campos base para INS.
- `admisiones.css`, `forms.css`, `admin.css`: estilos.
- `google-apps-script.gs`: backend para Google Apps Script.
- `appsscript.json`: manifiesto de Apps Script.
- `ADMISIONES_GOOGLE_SHEETS.md`: estructura de hojas y pasos.

## URLs de formularios

- `forms.html?form=inquiry`
- `forms.html?form=application&token=APP123`
- `forms.html?form=reenrollment&token=REN789`
- `forms.html?form=scholarship`
- `forms.html?form=teacher-primary&token=TCH456`
- `forms.html?form=teacher-early&token=TCH789`
- `forms.html?form=legal&token=LEG123`
- `forms.html?form=documents&token=DOC123`

## Acceso interno

`admin.html` usa un PIN simple configurado en `sync-config.js`.

Para producción, cambiar el PIN y luego reemplazarlo por validación de usuarios autorizados desde `settings_users_departments`.

## Publicación en GitHub Pages

1. Subir todos los archivos de esta carpeta a la raíz del repositorio.
2. En GitHub, ir a `Settings > Pages`.
3. Source: `Deploy from a branch`.
4. Branch: `main`.
5. Folder: `/ (root)`.
6. Guardar.
7. Abrir la URL pública de GitHub Pages.

## Conexión con Apps Script

1. Crear un proyecto de Google Apps Script.
2. Copiar el contenido de `google-apps-script.gs`.
3. Copiar el contenido de `appsscript.json` en Project Settings / manifest.
4. En Script Properties configurar:
   - `SPREADSHEET_ID`
   - `DRIVE_ROOT_FOLDER_ID`
   - `CALENDAR_ID`
   - `ADMISSIONS_EMAIL`
5. Deploy > New deployment > Web app.
6. Execute as: `Me`.
7. Access: `Anyone`.
8. Copiar la URL `/exec`.
9. Pegar esa URL en `sync-config.js` como `appsScriptUrl`.

## Checklist rápido

- Abrir `forms.html?form=inquiry` sin token.
- Probar un formulario con token inválido.
- Crear token desde Apps Script con `createAccessToken`.
- Abrir formulario restringido con token.
- Enviar un formulario.
- Confirmar fila en `forms_submissions`.
- Confirmar actualización en pipeline.
- Confirmar carpeta Drive.
- Confirmar PDF.
- Abrir `admin.html`.
- Probar filtros y dashboard.
