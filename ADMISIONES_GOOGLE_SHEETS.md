# Google Sheets Master - Admisiones 2026-2027

Crear un Google Sheet Master con estas hojas. El Apps Script también las crea automáticamente si no existen.

## Hojas requeridas

- `students_master`
- `families`
- `guardians`
- `inquiries`
- `admissions_pipeline`
- `reenrollment_pipeline`
- `scholarship_pipeline`
- `forms_submissions`
- `documents`
- `payments`
- `teacher_reviews`
- `scholarship_reviews`
- `calendar_events`
- `emails_log`
- `ins_data`
- `drive_folders`
- `access_tokens`
- `settings_documents`
- `settings_email_templates`
- `settings_grades`
- `settings_users_departments`
- `audit_log`

## Columnas comunes

Todas las escrituras incluyen:

- `created_at`
- `updated_at`
- `created_by`
- `updated_by`
- `source_form`
- `student_id`
- `family_id`
- `dashboard_key`
- `school_year`
- `current_status`

## Identificador principal

Usar siempre:

- `student_id = codigo_unico_nuevo`
- `dashboard_key = codigo_unico_nuevo + "_" + school_year`

Ejemplo:

- `student_id`: `NN20S21`
- `dashboard_key`: `NN20S21_2026-2027`

No usar el código CDE anterior como llave principal.

## access_tokens

Columnas recomendadas:

- `token`
- `form_type`
- `student_id`
- `family_id`
- `email`
- `expires_at`
- `status`
- `used`

Valores de `form_type`:

- `application`
- `reenrollment`
- `scholarship`
- `teacher-primary`
- `teacher-early`
- `legal`
- `documents`

## settings_documents

Columnas recomendadas:

- `process_type`
- `document_type`
- `required`
- `department`

Estados de documentos:

- `Not required`
- `Pending`
- `Received`
- `Approved`
- `Rejected`

## settings_email_templates

Columnas recomendadas:

- `template_id`
- `subject`
- `body`
- `language`
- `department`

Variables disponibles:

- `{{student_name}}`
- `{{guardian_name}}`
- `{{family_name}}`
- `{{grade}}`
- `{{school_year}}`
- `{{google_calendar_link}}`
- `{{google_meet_link}}`
- `{{payment_link}}`
- `{{application_link}}`
- `{{teacher_form_link}}`
- `{{documents_link}}`
- `{{matricula_amount}}`
- `{{deadline}}`
- `{{admissions_contact}}`
- `{{drive_folder_link}}`

## Google Drive

Crear una carpeta raíz privada para expedientes estudiantiles.

Copiar el ID de la carpeta y guardarlo en Script Properties:

- `DRIVE_ROOT_FOLDER_ID`

Cada estudiante tendrá una carpeta permanente con su `student_id`.

## Google Calendar

Crear o seleccionar un calendario para admisiones.

Copiar el Calendar ID y guardarlo en Script Properties:

- `CALENDAR_ID`

Eventos mínimos:

- `Inquiry Call`
- `Teacher Interview`
- `Scholarship Interview`
- `Internal Review Meeting`

## Checklist de pruebas

1. Abrir Inquiry Form sin token.
2. Enviar Inquiry.
3. Ver Inquiry en dashboard.
4. Crear evento de Google Calendar desde dashboard.
5. Generar Application Link con token.
6. Abrir Application Form con token válido.
7. Bloquear Application Form con token inválido.
8. Enviar Application Form.
9. Crear `student_id`.
10. Crear carpeta Drive.
11. Guardar PDF.
12. Activar pendiente de Teacher Form.
13. Generar Teacher Link con token.
14. Enviar Teacher Form.
15. Ver Teacher Form Received.
16. Registrar entrevista.
17. Mover estudiante a Accepted.
18. Enviar Legal Forms Link.
19. Subir documentos.
20. Detectar missing documents.
21. Confirmar application fee.
22. Confirmar matrícula.
23. Mover a Enrolled.
24. Abrir Re-enrollment con token.
25. Buscar estudiante por `codigo_unico_nuevo` y `birth_year`.
26. Prellenar datos.
27. Enviar actualización.
28. Revisar deuda en Finanzas.
29. Confirmar matrícula de reinscripción.
30. Mover a Re-Enrolled.
31. Enviar Scholarship Application.
32. Alertar a Dayana y Quia.
33. Registrar score.
34. Crear evento de entrevista de beca.
35. Generar Award Letter.
36. Registrar appeal o acceptance.
37. Ver todo actualizado en dashboard.
