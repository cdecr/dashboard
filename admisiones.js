const catalogs = window.INS_CATALOGS || {};
let activeLanguage = localStorage.getItem("cdeAdmissionsLanguage") || "es";

const translations = {
  es: {
    "app.title": "Admisiones CDE",
    "app.subtitle": "Reinscripcion y expediente interno",
    "app.note": "Los datos publicos se llenan una vez; los codigos internos se generan solo en la pestana INS.",
    "app.language": "Idioma",
    "nav.dashboard": "Dashboard",
    "nav.profile": "Perfil",
    "nav.admissions": "Admisiones",
    "nav.form": "Formulario",
    "nav.documents": "Documentos",
    "nav.ins": "INS",
    "nav.send": "Envio",
    "nav.emails": "Correos",
    "form.student": "Estudiante",
    "form.family": "Familia y contacto",
    "form.healthSchool": "Salud y escuela",
    "form.address": "Direccion",
    "form.internal": "Campos internos",
    "form.internalHelp": "Estos valores no se piden a la familia; se usan para preparar la carga del INS.",
    "formsHub.title": "Biblioteca de formularios",
    "formsHub.help": "Usa una sola pestaña principal y cambia entre los formularios requeridos para admisiones.",
    "formsHub.internalTitle": "Registro interno del estudiante",
    "formsHub.internalHelp": "Este formulario alimenta el perfil, dashboard e INS. Los formularios familiares y docentes se visualizan arriba.",
    "formsHub.dashboard": "Dashboard",
    "formsHub.required": "Requerido",
    "formsHub.optional": "Opcional",
    "formsHub.document": "Documento",
    "formsHub.upload": "Subir archivo",
    "formsHub.comments": "Comentarios",
    "formsHub.sent": "Enviados",
    "formsHub.completed": "Completados",
    "formsHub.pending": "Pendientes",
    "formsHub.responseList": "Lista de seguimiento",
    "formsHub.responseHelp": "Selecciona un boton de resumen para ver la lista correspondiente.",
    "formsHub.sendReminder": "Enviar recordatorio",
    "formsHub.sendMassEmail": "Enviar correo masivo",
    "formsHub.noResponses": "No hay estudiantes para este filtro.",
    "formsHub.openForm": "Ver formulario",
    "formsHub.reminderSubject": "Recordatorio de formulario pendiente - Casa de las Estrellas",
    "formsHub.formActions": "Acciones del formulario",
    "formsHub.sendForm": "Enviar formulario",
    "formsHub.downloadForm": "Descargar formulario",
    "formsHub.emailForm": "Enviar por correo",
    "admissions.title": "Proceso de admisiones",
    "admissions.help": "Seguimiento por pasos para nuevos estudiantes y reinscripcion.",
    "admissions.newStudents": "Nuevos estudiantes",
    "admissions.reEnrollment": "Reinscripcion",
    "admissions.massEmail": "Enviar correo del paso",
    "admissions.listTitle": "Lista de seguimiento",
    "admissions.listHelp": "Filtra por paso, abre el perfil y registra el avance.",
    "admissions.search": "Buscar estudiante",
    "admissions.stepFilter": "Filtrar por paso",
    "admissions.currentStep": "Paso actual",
    "admissions.status": "Estado",
    "admissions.allSteps": "Todos los pasos",
    "admissions.noStudents": "No hay estudiantes para este filtro.",
    "admissions.openProfile": "Abrir perfil",
    "admissions.sendEmail": "Enviar correo",
    "admissions.update": "Actualizar",
    "admissions.pending": "Pendiente",
    "admissions.inProgress": "En proceso",
    "admissions.complete": "Completo",
    "admissions.denied": "Denegado",
    "admissions.summaryTotal": "Total en proceso",
    "admissions.summaryWaiting": "Requieren seguimiento",
    "admissions.summaryComplete": "Completos",
    "admissions.summaryEnrolled": "Matriculados",
    "admissions.step1.new": "Inquiry form (lead)",
    "admissions.step2.new": "Application and Teacher Form sent",
    "admissions.step3.new": "Interview with Teacher",
    "admissions.step4.new": "Acceptance or Denial Letter sent",
    "admissions.step5.new": "Payment made / enrolled",
    "admissions.step6.new": "Forms/Documents/Contracts",
    "admissions.step7.new": "Welcome Letter",
    "admissions.step1.reenrollment": "Re-enrollment invitation",
    "admissions.step2.reenrollment": "Re-enrollment form sent",
    "admissions.step3.reenrollment": "Family/admin review",
    "admissions.step4.reenrollment": "Payment instructions sent",
    "admissions.step5.reenrollment": "Payment made / enrolled",
    "admissions.step6.reenrollment": "Forms/Documents/Contracts",
    "admissions.step7.reenrollment": "Welcome Letter",
    "field.academicYear": "Ano lectivo",
    "field.studentName": "Nombre completo",
    "field.birthDate": "Fecha de nacimiento",
    "field.age": "Edad",
    "field.gender": "Genero",
    "field.idType": "Tipo de identificacion",
    "field.idNumber": "Identificacion o pasaporte",
    "field.nationality": "Nacionalidad",
    "field.countryOrigin": "Pais de origen",
    "field.grade": "Nivel solicitado",
    "field.primaryLanguage": "Idioma principal",
    "field.secondaryLanguage": "Segundo idioma",
    "field.childPhoto": "Foto actual del estudiante",
    "field.guardianName": "Encargado principal",
    "field.email": "Correo",
    "field.phoneType": "Tipo de telefono",
    "field.phone": "Telefono",
    "field.parentAddress": "Direccion de padres",
    "field.motherName": "Nombre de madre",
    "field.motherId": "Pasaporte/cedula madre",
    "field.motherPhone": "Telefono madre",
    "field.fatherName": "Nombre de padre",
    "field.fatherId": "Pasaporte/cedula padre",
    "field.fatherPhone": "Telefono padre",
    "field.emergencyContact": "Contacto de emergencia",
    "field.emergencyPhone": "Telefono de emergencia",
    "field.doctorName": "Doctor / pediatra",
    "field.doctorPhone": "Telefono doctor",
    "field.siblings": "Hermanos en la escuela",
    "field.allergies": "Alergias",
    "field.mepNotes": "Notas MEP / Iveth",
    "field.province": "Provincia",
    "field.canton": "Canton",
    "field.district": "Distrito",
    "field.address": "Direccion completa",
    "field.startDate": "Vigencia desde",
    "field.endDate": "Vigencia hasta",
    "field.tariff": "Tipo tarifa INS",
    "field.risk": "Tipo riesgo INS",
    "action.submit": "Guardar y preparar envio",
    "action.clear": "Limpiar",
    "action.downloadCsv": "Descargar CSV INS",
    "action.openEmail": "Abrir correo",
    "action.copyEmail": "Copiar mensaje",
    "action.saveStudent": "Guardar estudiante",
    "action.downloadGradeList": "Descargar lista por grados",
    "action.downloadProfile": "Descargar perfil individual",
    "dashboard.totalStudents": "Estudiantes",
    "dashboard.pendingStudents": "Con pendientes",
    "dashboard.readyStudents": "Listos",
    "dashboard.formsIncomplete": "Formularios incompletos",
    "dashboard.docsPending": "Documentos pendientes",
    "dashboard.insPending": "Pendientes de INS",
    "dashboard.enrolled": "Matriculados",
    "dashboard.scholarshipRequests": "Solicitudes de beca",
    "dashboard.driveCreated": "Expedientes Drive creados",
    "dashboard.pendingActions": "Acciones pendientes",
    "dashboard.funnelTitle": "Actividad de admisiones",
    "dashboard.departmentQuick": "Vista rapida por departamento",
    "dashboard.studentProgress": "Avance del perfil",
    "dashboard.docsComplete": "Documentos completos",
    "dashboard.insStatus": "Estado INS",
    "dashboard.nextAction": "Proxima accion",
    "dashboard.studentsList": "Lista principal de estudiantes",
    "dashboard.studentsHelp": "Busca, abre expedientes y revisa requisitos pendientes desde un solo lugar.",
    "dashboard.search": "Buscar estudiante",
    "dashboard.filter": "Filtro",
    "dashboard.searchPlaceholder": "Nombre, grado, encargado, correo...",
    "dashboard.filterAll": "Todos",
    "dashboard.filterPending": "Con pendientes",
    "dashboard.filterReady": "Listos",
    "dashboard.filterDocs": "Documentos pendientes",
    "dashboard.filterNotEnrolled": "No matriculados",
    "dashboard.reviewFile": "Revisar expediente",
    "dashboard.filesUpToDate": "Expedientes al dia",
    "dashboard.addStudentName": "Agregar nombre del estudiante",
    "dashboard.funnelStarted": "Formularios iniciados",
    "dashboard.funnelComplete": "Formularios completos",
    "dashboard.funnelEvaluation": "En evaluacion",
    "dashboard.funnelApproved": "Aprobados",
    "table.student": "Estudiante",
    "table.grade": "Grado",
    "table.guardian": "Encargado",
    "table.profile": "Perfil",
    "table.documents": "Documentos",
    "table.pending": "Pendientes",
    "table.actions": "Acciones",
    "table.status": "Estado",
    "table.category": "Tipo",
    "table.matricula": "Matricula",
    "table.form": "Formulario",
    "table.email": "Correo",
    "table.notes": "Notas",
    "table.open": "Abrir",
    "table.preview": "Vista previa",
    "status.pending": "Pendiente",
    "status.ready": "Listo",
    "status.complete": "Completo",
    "status.noName": "Sin nombre",
    "status.currentDraft": "Borrador actual",
    "status.noMatches": "No hay estudiantes que coincidan con la busqueda.",
    "status.confirmed": "Confirmado",
    "status.notConfirmed": "No confirmado",
    "category.staff": "STAFF",
    "category.scholarship": "Beca",
    "category.regular": "Estudiante regular",
    "docStatus.Pendiente": "Pendiente",
    "docStatus.Recibido": "Recibido",
    "docStatus.En revision": "En revision",
    "docStatus.Completo": "Completo",
    "docStatus.No aplica": "No aplica",
    "status.noRoster": "La lista por grados se mostrara aqui cuando se importe.",
    "status.noRosterSummary": "Sin lista importada",
    "status.importRosterHelp": "Exporta la hoja como CSV y usa Importar CSV.",
    "status.copied": "Copiado",
    "send.saved": "Formulario guardado. El correo de confirmacion esta listo para {email}.",
    "send.family": "la familia",
    "select.placeholder": "Seleccione",
    "grades.summary": "{total} estudiantes · {unconfirmed} no confirmados",
    "pending.profileFields": "{count} campos de perfil",
    "pending.insFields": "{count} datos INS",
    "pending.documents": "{count} documentos",
    "profile.basic": "Informacion basica del estudiante",
    "profile.health": "Salud, emergencia y MEP",
    "profile.parents": "Informacion de padres",
    "profile.studentName": "Nombre del estudiante",
    "profile.dob": "Fecha de nacimiento",
    "profile.gender": "Genero",
    "profile.gradeLevel": "Nivel / grado",
    "profile.studentCategory": "Tipo de estudiante",
    "profile.addressNosara": "Direccion en Nosara",
    "profile.countryOrigin": "Pais de origen",
    "profile.primaryLanguage": "Idioma principal",
    "profile.secondaryLanguage": "Segundo idioma",
    "profile.currentPhoto": "Foto actual",
    "profile.photoDriveOnly": "Solo expediente individual / Drive",
    "profile.emergencyContact": "Contacto de emergencia",
    "profile.emergencyPhone": "Telefono de emergencia",
    "profile.doctorName": "Doctor / pediatra",
    "profile.doctorPhone": "Telefono doctor",
    "profile.siblings": "Hermanos en la escuela",
    "profile.allergies": "Alergias",
    "profile.mepNotes": "Notas MEP / Iveth",
    "profile.primaryGuardian": "Encargado principal",
    "profile.parentAddress": "Direccion de padres",
    "profile.motherName": "Nombre de madre",
    "profile.motherId": "Pasaporte/cedula madre",
    "profile.motherPhone": "Telefono madre",
    "profile.fatherName": "Nombre de padre",
    "profile.fatherId": "Pasaporte/cedula padre",
    "profile.fatherPhone": "Telefono padre",
    "profile.searchTitle": "Buscar estudiante",
    "profile.searchHelp": "Busca por nombre, grado, encargado o correo. Selecciona un estudiante para ver el expediente abajo.",
    "profile.search": "Buscar",
    "profile.searchPlaceholder": "Nombre, grado, encargado, correo...",
    "profile.gradeFilter": "Filtrar por grado",
    "profile.allGrades": "Todos los grados",
    "profile.detailTitle": "Perfil completo del estudiante",
    "profile.detailHelp": "Selecciona un estudiante de la lista para ver su perfil, documentos pendientes y datos principales.",
    "profile.selectStudent": "Selecciona un estudiante",
    "profile.noResults": "No hay estudiantes que coincidan con la busqueda.",
    "profile.documentsPending": "Documentos pendientes",
    "profile.documentsComplete": "Documentos completos",
    "profile.noPendingDocuments": "No hay documentos pendientes registrados.",
    "profile.downloadNeedsSelection": "Selecciona un estudiante para descargar su perfil.",
    "grades.title": "Lista por grados 2026/27",
    "grades.help": "Los estudiantes marcados en rojo/rosa se manejan como no confirmados.",
    "grades.import": "Importar CSV",
    "documents.title": "Documentos, formularios y contratos",
    "documents.help": "Lista base 2026/27 para revisar por estudiante. Val's contract se agrego como requerido.",
    "documents.item": "Documento",
    "documents.status": "Estado",
    "documents.owner": "Responsable",
    "documents.notes": "Notas",
    "ins.title": "Pestana INS automatica",
    "ins.help": "Esta vista traduce las respuestas familiares a los codigos internos de la plantilla INS.",
    "send.title": "Envio del formulario",
    "send.pending": "Cuando guardes el formulario, aqui aparecera el mensaje para la familia y el correo listo.",
    "emails.title": "Plantillas de correo",
    "emails.invite": "Invitacion Form 1",
    "emails.confirm": "Confirmacion despues de enviar",
  },
  en: {
    "app.title": "CDE Admissions",
    "app.subtitle": "Re-enrollment and internal file",
    "app.note": "Public fields are entered once; internal codes are generated only in the INS tab.",
    "app.language": "Language",
    "nav.dashboard": "Dashboard",
    "nav.profile": "Profile",
    "nav.admissions": "Admissions",
    "nav.form": "Form",
    "nav.documents": "Documents",
    "nav.ins": "INS",
    "nav.send": "Send",
    "nav.emails": "Emails",
    "form.student": "Student",
    "form.family": "Family and contact",
    "form.healthSchool": "Health and school",
    "form.address": "Address",
    "form.internal": "Internal fields",
    "form.internalHelp": "These values are not requested from families; they prepare the INS upload.",
    "formsHub.title": "Forms library",
    "formsHub.help": "Use one main tab and switch between the admissions forms required for each process.",
    "formsHub.internalTitle": "Internal student record",
    "formsHub.internalHelp": "This form feeds the profile, dashboard, and INS. Family and teacher forms are shown above.",
    "formsHub.dashboard": "Dashboard",
    "formsHub.required": "Required",
    "formsHub.optional": "Optional",
    "formsHub.document": "Document",
    "formsHub.upload": "Upload file",
    "formsHub.comments": "Comments",
    "formsHub.sent": "Sent",
    "formsHub.completed": "Completed",
    "formsHub.pending": "Pending",
    "formsHub.responseList": "Follow-up list",
    "formsHub.responseHelp": "Select a summary button to view the matching list.",
    "formsHub.sendReminder": "Send reminder",
    "formsHub.sendMassEmail": "Send mass email",
    "formsHub.noResponses": "There are no students for this filter.",
    "formsHub.openForm": "View form",
    "formsHub.reminderSubject": "Pending form reminder - Casa de las Estrellas",
    "formsHub.formActions": "Form actions",
    "formsHub.sendForm": "Submit form",
    "formsHub.downloadForm": "Download form",
    "formsHub.emailForm": "Send by email",
    "admissions.title": "Admissions process",
    "admissions.help": "Step-by-step follow-up for new students and re-enrollment.",
    "admissions.newStudents": "New students",
    "admissions.reEnrollment": "Re-enrollment",
    "admissions.massEmail": "Send step email",
    "admissions.listTitle": "Follow-up list",
    "admissions.listHelp": "Filter by step, open the student profile, and update progress.",
    "admissions.search": "Search student",
    "admissions.stepFilter": "Filter by step",
    "admissions.currentStep": "Current step",
    "admissions.status": "Status",
    "admissions.allSteps": "All steps",
    "admissions.noStudents": "No students match this filter.",
    "admissions.openProfile": "Open profile",
    "admissions.sendEmail": "Send email",
    "admissions.update": "Update",
    "admissions.pending": "Pending",
    "admissions.inProgress": "In progress",
    "admissions.complete": "Complete",
    "admissions.denied": "Denied",
    "admissions.summaryTotal": "Total in process",
    "admissions.summaryWaiting": "Need follow-up",
    "admissions.summaryComplete": "Completed",
    "admissions.summaryEnrolled": "Enrolled",
    "admissions.step1.new": "Inquiry form (lead)",
    "admissions.step2.new": "Application and Teacher Form sent",
    "admissions.step3.new": "Interview with Teacher",
    "admissions.step4.new": "Acceptance or Denial Letter sent",
    "admissions.step5.new": "Payment made / enrolled",
    "admissions.step6.new": "Forms/Documents/Contracts",
    "admissions.step7.new": "Welcome Letter",
    "admissions.step1.reenrollment": "Re-enrollment invitation",
    "admissions.step2.reenrollment": "Re-enrollment form sent",
    "admissions.step3.reenrollment": "Family/admin review",
    "admissions.step4.reenrollment": "Payment instructions sent",
    "admissions.step5.reenrollment": "Payment made / enrolled",
    "admissions.step6.reenrollment": "Forms/Documents/Contracts",
    "admissions.step7.reenrollment": "Welcome Letter",
    "field.academicYear": "Academic year",
    "field.studentName": "Full name",
    "field.birthDate": "Date of birth",
    "field.age": "Age",
    "field.gender": "Gender",
    "field.idType": "Identification type",
    "field.idNumber": "ID or passport",
    "field.nationality": "Nationality",
    "field.countryOrigin": "Country of origin",
    "field.grade": "Requested level",
    "field.primaryLanguage": "Primary language",
    "field.secondaryLanguage": "Secondary language",
    "field.childPhoto": "Current student photo",
    "field.guardianName": "Primary guardian",
    "field.email": "Email",
    "field.phoneType": "Phone type",
    "field.phone": "Phone",
    "field.parentAddress": "Parent address",
    "field.motherName": "Mother name",
    "field.motherId": "Mother passport/ID",
    "field.motherPhone": "Mother phone",
    "field.fatherName": "Father name",
    "field.fatherId": "Father passport/ID",
    "field.fatherPhone": "Father phone",
    "field.emergencyContact": "Emergency contact",
    "field.emergencyPhone": "Emergency phone",
    "field.doctorName": "Doctor / pediatrician",
    "field.doctorPhone": "Doctor phone",
    "field.siblings": "Siblings at school",
    "field.allergies": "Allergies",
    "field.mepNotes": "MEP / Iveth notes",
    "field.province": "Province",
    "field.canton": "Canton",
    "field.district": "District",
    "field.address": "Full address",
    "field.startDate": "Start date",
    "field.endDate": "End date",
    "field.tariff": "INS tariff type",
    "field.risk": "INS risk type",
    "action.submit": "Save and prepare send",
    "action.clear": "Clear",
    "action.downloadCsv": "Download INS CSV",
    "action.openEmail": "Open email",
    "action.copyEmail": "Copy message",
    "action.saveStudent": "Save student",
    "action.downloadGradeList": "Download grade list",
    "action.downloadProfile": "Download individual profile",
    "dashboard.totalStudents": "Students",
    "dashboard.pendingStudents": "With pending items",
    "dashboard.readyStudents": "Ready",
    "dashboard.formsIncomplete": "Incomplete forms",
    "dashboard.docsPending": "Pending documents",
    "dashboard.insPending": "Pending INS",
    "dashboard.enrolled": "Enrolled",
    "dashboard.scholarshipRequests": "Scholarship requests",
    "dashboard.driveCreated": "Drive files created",
    "dashboard.pendingActions": "Pending actions",
    "dashboard.funnelTitle": "Admissions activity",
    "dashboard.departmentQuick": "Department quick view",
    "dashboard.studentProgress": "Profile progress",
    "dashboard.docsComplete": "Documents complete",
    "dashboard.insStatus": "INS status",
    "dashboard.nextAction": "Next action",
    "dashboard.studentsList": "Main student list",
    "dashboard.studentsHelp": "Search, open files, and review missing requirements from one place.",
    "dashboard.search": "Search student",
    "dashboard.filter": "Filter",
    "dashboard.searchPlaceholder": "Name, grade, guardian, email...",
    "dashboard.filterAll": "All",
    "dashboard.filterPending": "With pending items",
    "dashboard.filterReady": "Ready",
    "dashboard.filterDocs": "Pending documents",
    "dashboard.filterNotEnrolled": "Not enrolled",
    "dashboard.reviewFile": "Review file",
    "dashboard.filesUpToDate": "Files up to date",
    "dashboard.addStudentName": "Add student name",
    "dashboard.funnelStarted": "Forms started",
    "dashboard.funnelComplete": "Forms complete",
    "dashboard.funnelEvaluation": "In evaluation",
    "dashboard.funnelApproved": "Approved",
    "table.student": "Student",
    "table.grade": "Grade",
    "table.guardian": "Guardian",
    "table.profile": "Profile",
    "table.documents": "Documents",
    "table.pending": "Pending",
    "table.actions": "Actions",
    "table.status": "Status",
    "table.category": "Type",
    "table.matricula": "Tuition",
    "table.form": "Form",
    "table.email": "Email",
    "table.notes": "Notes",
    "table.open": "Open",
    "table.preview": "Preview",
    "status.pending": "Pending",
    "status.ready": "Ready",
    "status.complete": "Complete",
    "status.noName": "No name",
    "status.currentDraft": "Current draft",
    "status.noMatches": "No students match the search.",
    "status.confirmed": "Confirmed",
    "status.notConfirmed": "Not confirmed",
    "category.staff": "STAFF",
    "category.scholarship": "Scholarship",
    "category.regular": "Regular student",
    "docStatus.Pendiente": "Pending",
    "docStatus.Recibido": "Received",
    "docStatus.En revision": "In review",
    "docStatus.Completo": "Complete",
    "docStatus.No aplica": "Not applicable",
    "status.noRoster": "The grade roster will appear here after import.",
    "status.noRosterSummary": "No roster imported",
    "status.importRosterHelp": "Export the sheet as CSV and use Import CSV.",
    "status.copied": "Copied",
    "send.saved": "Form saved. The confirmation email is ready for {email}.",
    "send.family": "the family",
    "select.placeholder": "Select",
    "grades.summary": "{total} students · {unconfirmed} not confirmed",
    "pending.profileFields": "{count} profile fields",
    "pending.insFields": "{count} INS fields",
    "pending.documents": "{count} documents",
    "profile.basic": "Basic Student Information",
    "profile.health": "Health, Emergency, and MEP",
    "profile.parents": "Parent Information",
    "profile.studentName": "Student Name",
    "profile.dob": "DOB",
    "profile.gender": "Gender",
    "profile.gradeLevel": "Grade Level",
    "profile.studentCategory": "Student type",
    "profile.addressNosara": "Address in Nosara",
    "profile.countryOrigin": "Country of Origin",
    "profile.primaryLanguage": "Primary Language",
    "profile.secondaryLanguage": "Secondary Language",
    "profile.currentPhoto": "Current Photo",
    "profile.photoDriveOnly": "Individual file / Drive only",
    "profile.emergencyContact": "Emergency Contact",
    "profile.emergencyPhone": "Emergency Phone",
    "profile.doctorName": "Doctor Name",
    "profile.doctorPhone": "Doctor Phone",
    "profile.siblings": "Siblings at School",
    "profile.allergies": "Allergies",
    "profile.mepNotes": "MEP / Iveth Notes",
    "profile.primaryGuardian": "Primary Guardian",
    "profile.parentAddress": "Parent Address",
    "profile.motherName": "Mother Name",
    "profile.motherId": "Mother Passport/Cedula",
    "profile.motherPhone": "Mother Phone",
    "profile.fatherName": "Father Name",
    "profile.fatherId": "Father Passport/Cedula",
    "profile.fatherPhone": "Father Phone",
    "profile.searchTitle": "Search student",
    "profile.searchHelp": "Search by name, grade, guardian, or email. Select a student to view the file below.",
    "profile.search": "Search",
    "profile.searchPlaceholder": "Name, grade, guardian, email...",
    "profile.gradeFilter": "Filter by grade",
    "profile.allGrades": "All grades",
    "profile.detailTitle": "Complete student profile",
    "profile.detailHelp": "Select a student from the list to view profile, pending documents, and key data.",
    "profile.selectStudent": "Select a student",
    "profile.noResults": "No students match the search.",
    "profile.documentsPending": "Pending documents",
    "profile.documentsComplete": "Completed documents",
    "profile.noPendingDocuments": "No pending documents registered.",
    "profile.downloadNeedsSelection": "Select a student to download the profile.",
    "grades.title": "2026/27 Grade roster",
    "grades.help": "Students marked in red/pink are treated as not confirmed.",
    "grades.import": "Import CSV",
    "documents.title": "Documents, forms, and contracts",
    "documents.help": "Base 2026/27 checklist by student. Val's contract has been added as required.",
    "documents.item": "Document",
    "documents.status": "Status",
    "documents.owner": "Owner",
    "documents.notes": "Notes",
    "ins.title": "Automatic INS tab",
    "ins.help": "This view converts family answers into the internal codes required by the INS template.",
    "send.title": "Form sending",
    "send.pending": "After saving the form, the family message and email draft will appear here.",
    "emails.title": "Email templates",
    "emails.invite": "Form 1 invitation",
    "emails.confirm": "Confirmation after submission",
  },
};

function t(key, replacements = {}) {
  const template = translations[activeLanguage]?.[key] || translations.es[key] || key;
  return Object.entries(replacements).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), template);
}

const insHeaders = [
  "Vigencia desde",
  "Vigencia hasta",
  "Tipo de identificación",
  "Identificación",
  "Primer Apellido",
  "Segundo Apellido",
  "Primer Nombre",
  "Segundo Nombre",
  "Genero",
  "Fecha de Nacimiento",
  "Correo Electronico",
  "Nacionalidad",
  "Provincia",
  "Cantón",
  "Distrito",
  "Direccion completa",
  "Tipo de telefono",
  "Teléfono",
  "Tipo tarifa",
  "Tipo de riesgo",
];

const requiredProfileFields = [
  "studentName",
  "birthDate",
  "gender",
  "address",
  "emergencyContact",
  "emergencyPhone",
  "doctorName",
  "doctorPhone",
  "grade",
  "allergies",
  "primaryLanguage",
  "secondaryLanguage",
  "countryOrigin",
  "nationality",
  "idType",
  "idNumber",
  "province",
  "canton",
  "district",
  "guardianName",
  "email",
  "phone",
  "motherName",
  "motherId",
  "motherPhone",
  "fatherName",
  "fatherId",
  "fatherPhone",
];

const documentChecklist = [
  {
    name: "Enrollment Contract",
    owner: "Admissions / family",
    note: "Required for 2026/27 enrollment packet.",
  },
  {
    name: "Val's Contract",
    owner: "Val / Admissions",
    note: "New required document for 2026/27. Meeting needed to confirm final contract flow.",
  },
  {
    name: "Enrollment Form",
    owner: "Family",
    note: "Core enrollment data, reused in student profile.",
  },
  {
    name: "Photo Release Form",
    owner: "Family / Val",
    note: "Needs update. May move into Val's contract document after meeting.",
  },
  {
    name: "Vaccine Affidavit / Vaccine Card",
    owner: "Family / Administration",
    note: "Track affidavit or vaccine card upload.",
  },
  {
    name: "Application Form",
    owner: "Family",
    note: "Reference: Odoo application form.",
  },
  {
    name: "Re-Enrollment Form",
    owner: "Family",
    note: "Reference: Odoo re-enrollment form.",
  },
  {
    name: "Teacher Form - Primary",
    owner: "Teacher",
    note: "Use for primary applicants when applicable.",
  },
  {
    name: "Teacher Form - EC",
    owner: "Teacher",
    note: "Use for early childhood applicants when applicable.",
  },
  {
    name: "Scholarship Application",
    owner: "Family / Finance",
    note: "Current application needs replacement in a future version.",
  },
  {
    name: "Photo of Passports / Cedulas",
    owner: "Family",
    note: "Collect for parents/guardians and student when applicable.",
  },
];

const documentStatuses = [
  "Pendiente",
  "Recibido",
  "En revision",
  "Completo",
  "No aplica",
];

const gradeOptions = [
  "Kindergarten (ages 3 1/2-6 1/2) | Preescolar",
  "Kindergarten FULL DAY | Preescolar JORNADA COMPLETA",
  "First Grade | Primer Grado",
  "Second Grade | Segundo Grado",
  "Third Grade | Tercer Grado",
  "Fourth Grade | Cuarto Grado",
  "Fifth Grade | Quinto Grado",
  "Sixth Grade | Sexto Grado",
];

const yesNoOptions = ["Yes | Si", "No"];
const genderOptions = ["Boy | Niño", "Girl | Niña"];
const teacherRatingOptions = ["Outstanding | Pendiente", "Strong | Fuerte", "Age Appropriate | Apropiado para la edad", "Emerging | Emergente", "Not Yet Evident | Aun no es evidente"];

const sharedStudentFields = [
  { label: "Student Full Name | Nombre completo del estudiante", required: true },
  { label: "Gender | Genero", type: "select", options: genderOptions, required: true },
  { label: "Date of Birth | Fecha de nacimiento", type: "date", required: true },
  { label: "Student Passport / ID number | Numero de pasaporte/identificacion del estudiante", required: true },
  { label: "Student's primary language | Idioma principal del estudiante", required: true },
  { label: "Student's second language | Segunda lengua del estudiante", required: true },
  { label: "Student Grade '26-'27 | Clase de Estudiante '26-'27", type: "select", options: gradeOptions, required: true },
];

const guardianFields = (number, required = false) => [
  { label: `Parent/Guardian ${number} Full Name | Nombre completo del padre/tutor ${number}`, required },
  { label: `Parent/Guardian ${number} - Relationship to Student | Padre/Tutor ${number} - Relacion con el Estudiante`, required },
  { label: `Parent/Guardian ${number} - Occupation | Padre/Tutor ${number} - Ocupacion`, required },
  { label: `Parent/Guardian ${number} Phone Number | Numero de telefono del padre/tutor ${number}`, placeholder: "+506", required },
  { label: `Parent/Guardian ${number} Email Address | Direccion de correo electronico del padre/tutor ${number}`, type: "email", required },
  { label: `Parent/Guardian ${number} - Address | Padre / Tutor ${number} - Direccion`, required },
  { label: `Parent/Guardian ${number} - Passport or ID number | Padre/Tutor ${number} - Numero de pasaporte o identificacion`, required },
  { label: `Parent/Guardian ${number} - Nationality | Padre / Tutor ${number} - Nacionalidad`, required },
  { label: `Parent/Guardian ${number} - Preferred Language | Padre/Tutor ${number} - Idioma Preferido`, required },
];

const earlyChildhoodSkills = [
  "Puts on own coat | Se pone su propio abrigo",
  "Zips/Buttons/Ties Shoes | Cremalleras/Botones/Cordones para zapatos",
  "Eats without assistance | Come sin ayuda",
  "Cares for self and belongings | Se preocupa por si mismo y sus pertenencias",
  "Seeks adult help when necessary | Busca ayuda de un adulto cuando es necesario",
  "Fully toilet trained | Totalmente entrenado para ir al baño",
  "Tries to solve problems | Intenta resolver problemas",
  "Copes with frustration | Lidia con la frustracion",
  "Focus on self-initiated activity | Centrarse en la actividad autoiniciada",
  "Focus on teacher-directed activity | Centrarse en la actividad dirigida por el profesor",
  "Listens to verbal story | Escucha la historia verbal",
  "Initiates self-directed play | Inicia el juego autodirigido",
  "Express needs to adults | Expresar necesidades a adultos",
  "Uses four to six-word sentences | Utiliza oraciones de cuatro a seis palabras",
  "Able to be understood | Capaz de ser entendido/a",
  "Respectful of others | Respetuoso/a de los demas",
  "Cooperative | Cooperativo/a",
  "Follows teacher directions | Sigue las instrucciones del maestro",
  "Shows caring for others | Muestra cuidado por los demas",
  "Can take turns & shares | Puede tomar turnos y compartir",
  "Can play independently | Puede jugar de forma independiente",
  "Able to play imaginatively | Capaz de jugar imaginativamente",
  "Able to delay gratification | Capaz de retrasar la gratificacion",
  "Able to resolve conflicts | Capaz de resolver conflictos",
  "Able to transition with group | Capaz de hacer transicion con el grupo",
  "Able to sustain play | Capaz de sostener el juego",
  "Uses materials purposefully | Utiliza los materiales con proposito",
  "Capacity to form friendships | Capacidad para formar amistades",
  "Is eager and curious | Es entusiasta y curioso/a",
  "Is self-confident | Tiene seguridad en si mismo/a",
];

const formsLibrary = [
  {
    key: "new-admission",
    title: "New Student Admission Form | Formulario de admision de nuevos estudiantes",
    summary: "For new applicants. Captures student, guardian, previous school, health, financial aid interest, signature, and acknowledgment.",
    sections: [
      { title: "Student information | Informacion del estudiante", fields: sharedStudentFields },
      { title: "Parent/Guardian 1 | Padre/Tutor 1", fields: guardianFields(1, true) },
      { title: "Parent/Guardian 2 | Padre/Tutor 2", fields: guardianFields(2, false) },
      {
        title: "Family and financial aid | Familia y ayuda financiera",
        fields: [
          { label: "SIBLINGS - Name / Age / School | HERMANOS - Nombre / Edad / Escuela", type: "textarea", wide: true },
          { label: "Are you interested in applying for financial aid? | Esta interesado en solicitar ayuda financiera?", type: "select", options: yesNoOptions, required: true },
        ],
      },
      {
        title: "Previous school | Escuela anterior",
        fields: [
          { label: "Previous School Name | Nombre de la escuela anterior" },
          { label: "Previous School Teacher or Admin Contact | Contacto del maestro o administrador" },
          { label: "Previous School Phone Number | Telefono de la escuela anterior", placeholder: "+506" },
          { label: "Previous School Email | Correo electronico de la escuela anterior", type: "email" },
          { label: "Previous School Address | Direccion de la escuela anterior", wide: true },
          { label: "Student's Last Grade Completed | Ultimo grado completado por el estudiante" },
          { label: "Student's last report card | Ultima boleta de calificaciones", type: "file" },
          { label: "Permission for Casa de las Estrellas to request transcripts/records | Permiso para solicitar transcripciones/registros", type: "checkbox", wide: true },
        ],
      },
      {
        title: "Health and student context | Salud y contexto del estudiante",
        fields: [
          { label: "Does your child have special needs, allergies, or health considerations? | Tiene necesidades especiales, alergias o consideraciones de salud?", type: "textarea", required: true, wide: true },
          { label: "Please describe your child's interests, strengths, or anything else you'd like us to know | Describa intereses, fortalezas u otra informacion", type: "textarea", required: true, wide: true },
        ],
      },
      {
        title: "Signature and acknowledgment | Firma y reconocimiento",
        fields: [
          { label: "Parent/Guardian Signature | Firma del padre/tutor", required: true },
          { label: "Parent/Guardian Signature Date | Fecha de firma", type: "date", required: true },
          { label: "I agree to receive communications and allow the school to store the provided data | Acepto recibir comunicaciones y almacenamiento de datos", type: "checkbox", required: true, wide: true },
        ],
      },
    ],
  },
  {
    key: "re-enrollment",
    title: "Re-Enrollment Form | Formulario de reinscripcion",
    summary: "For returning families. Includes the no re-enrollment option, updated student/family information, health notes, registration fee, and signature.",
    intro: "If a family is not re-enrolling for 2026/27, they can check the abbreviated-form option first. Returning families should use the student's full name consistently across all documents.",
    sections: [
      {
        title: "Re-enrollment status | Estado de reinscripcion",
        fields: [{ label: "I do not plan to re-enroll my child for the 2026/27 school year | No planeo reinscribir a mi hijo/a", type: "checkbox", wide: true }],
      },
      { title: "Student information | Informacion del estudiante", fields: sharedStudentFields },
      { title: "Parent/Guardian 1 | Padre/Tutor 1", fields: guardianFields(1, true) },
      { title: "Parent/Guardian 2 | Padre/Tutor 2", fields: guardianFields(2, false) },
      {
        title: "Family, health, and payment | Familia, salud y pago",
        fields: [
          { label: "SIBLINGS - Name / Age / School | HERMANOS - Nombre / Edad / Escuela", type: "textarea", wide: true },
          { label: "Does your child have special needs, allergies, or health considerations? | Tiene necesidades especiales, alergias o consideraciones de salud?", type: "textarea", required: true, wide: true },
          { label: "Registration Fee | Cuota de inscripcion", type: "select", options: ["CRC 550,000 per child | CRC 550,000 por niño/a"], required: true },
        ],
      },
      {
        title: "Signature and acknowledgment | Firma y reconocimiento",
        fields: [
          { label: "Parent/Guardian Signature | Firma del padre/tutor", required: true },
          { label: "Parent/Guardian Signature Date | Fecha de firma", type: "date", required: true },
          { label: "I agree to receive communications and allow the school to store the provided data | Acepto recibir comunicaciones y almacenamiento de datos", type: "checkbox", required: true, wide: true },
        ],
      },
    ],
  },
  {
    key: "teacher-primary",
    title: "Primary Grade Confidential Teacher Form | Formulario confidencial para maestros de primaria",
    summary: "Confidential teacher reference for primary applicants. Captures teacher details, student strengths, social development, support needs, and signature.",
    intro: "To the teacher: Thank you for your time. This form is sent directly to Casa de las Estrellas and remains confidential in the student's file.",
    sections: [
      {
        title: "Teacher and student | Profesor y estudiante",
        fields: [
          { label: "Your Name (Teacher) | Tu nombre (profesor)", required: true },
          { label: "School Name | Nombre de la escuela", required: true },
          { label: "Your Email | Tu correo electronico", type: "email", required: true },
          { label: "Job Title | Titulo profesional", required: true },
          { label: "Student Full Name | Nombre completo del estudiante", required: true },
          { label: "How long have you known this student? | Cuanto tiempo hace que conoce al estudiante?", required: true },
        ],
      },
      {
        title: "Primary evaluation | Evaluacion primaria",
        fields: [
          "Willingness to try new activities | Voluntad de probar nuevas actividades",
          "Ability to focus on and complete a task | Capacidad para concentrarse y completar una tarea",
          "Ability to work in groups | Capacidad para trabajar en grupo",
          "Ability to work independently | Capacidad para trabajar de forma independiente",
          "Attitude towards him/herself | Actitud hacia si mismo/a",
          "Ability to resolve conflicts | Capacidad para resolver conflictos",
          "Ability to develop friendships | Capacidad para desarrollar amistades",
          "Ability to use criticism for growth | Capacidad de utilizar la critica para crecer",
        ].map((label) => ({ label, type: "rating", required: true })),
      },
      {
        title: "Narrative responses | Respuestas narrativas",
        fields: [
          { label: "Describe the student's most important accomplishment in your classroom | Logro mas importante en el aula", type: "textarea", required: true, wide: true },
          { label: "Describe areas that most need adult support or supervision | Areas que necesitan apoyo o supervision adulta", type: "textarea", required: true, wide: true },
          { label: "Describe the student's social relationships in your school community | Relaciones sociales del estudiante", type: "textarea", required: true, wide: true },
          { label: "Describe the family's relationship to the school community | Relacion de la familia con la comunidad escolar", type: "textarea", required: true, wide: true },
          { label: "There is additional information better conveyed in a phone conversation | Hay informacion adicional para conversacion telefonica", type: "select", options: yesNoOptions, required: true },
          { label: "Additional comments or areas of concern | Comentarios adicionales o areas de preocupacion", type: "textarea", required: true, wide: true },
          { label: "Teacher Signature | Firma del maestro", required: true },
          { label: "Teacher Signature Date | Fecha de firma", type: "date", required: true },
        ],
      },
    ],
  },
  {
    key: "teacher-early-childhood",
    title: "Early Childhood Confidential Teacher Form | Formulario confidencial para maestros de primera infancia",
    summary: "Confidential teacher reference for early childhood applicants. Uses developmental ratings with comments for each skill.",
    intro: "To the teacher: Thank you for your time. This form is sent directly to Casa de las Estrellas and remains confidential in the student's file.",
    sections: [
      {
        title: "Teacher and student | Profesor y estudiante",
        fields: [
          { label: "Your Name (Teacher) | Tu nombre (profesor)", required: true },
          { label: "School Name | Nombre de la escuela", required: true },
          { label: "Your Email | Tu correo electronico", type: "email", required: true },
          { label: "Job Title | Titulo profesional", required: true },
          { label: "Student Full Name | Nombre completo del estudiante", required: true },
          { label: "How long have you known this student? | Cuanto tiempo hace que conoce al estudiante?", required: true },
        ],
      },
      {
        title: "Developmental ratings | Evaluaciones de desarrollo",
        fields: earlyChildhoodSkills.map((label) => ({ label, type: "ratingWithComments", required: true, wide: true })),
      },
    ],
  },
  {
    key: "scholarship",
    title: "Scholarship Application | Solicitud de beca",
    summary: "For new and returning families applying for financial aid. Collects family situation, scholarship category, financial documentation, and review notes.",
    sections: [
      {
        title: "Applicant information | Informacion del solicitante",
        fields: [
          { label: "Student Full Name | Nombre completo del estudiante", required: true },
          { label: "Parent/Guardian Full Name | Nombre del padre/tutor", required: true },
          { label: "Email | Correo electronico", type: "email", required: true },
          { label: "Phone | Telefono", placeholder: "+506", required: true },
          { label: "Scholarship type | Tipo de beca", type: "select", options: ["Heritage Scholarship | Beca Heritage", "International Scholarship | Beca internacional"], required: true },
          { label: "Length of time living in Nosara | Tiempo viviendo en Nosara", required: true },
          { label: "Scholarship amount requested | Monto de beca solicitado", required: true },
        ],
      },
      {
        title: "Family and community context | Contexto familiar y comunitario",
        fields: [
          { label: "Describe your family's financial situation | Describa la situacion financiera familiar", type: "textarea", required: true, wide: true },
          { label: "Community engagement or local contribution | Participacion o contribucion comunitaria", type: "textarea", wide: true },
          { label: "Commitment to Waldorf education | Compromiso con la educacion Waldorf", type: "textarea", wide: true },
          { label: "Student academic/behavioral context | Contexto academico/conductual del estudiante", type: "textarea", wide: true },
        ],
      },
      {
        title: "Required documents | Documentos requeridos",
        fields: [
          "Recent pay stubs or tax returns | Talonarios recientes o declaracion de impuestos",
          "Bank statements from the past 3-6 months | Estados bancarios de 3-6 meses",
          "Government assistance documents, if applicable | Documentos de asistencia gubernamental, si aplica",
          "Birth certificates of children | Certificados de nacimiento de los hijos",
          "Proof of guardianship, if applicable | Prueba de tutela, si aplica",
          "Business income statement or invoices, if self-employed | Estado de ingresos o facturas, si trabaja independiente",
          "Sworn declaration / notarized letter, if informal income | Declaracion jurada o carta notarizada, si ingreso informal",
          "Payment records, receipts, contracts, or digital payment records | Registros de pago, recibos, contratos o pagos digitales",
        ].map((label) => ({ label, type: "document" })),
      },
      {
        title: "Signature | Firma",
        fields: [
          { label: "Parent/Guardian Signature | Firma del padre/tutor", required: true },
          { label: "Signature Date | Fecha de firma", type: "date", required: true },
          { label: "I confirm the information provided is accurate | Confirmo que la informacion proporcionada es correcta", type: "checkbox", required: true, wide: true },
        ],
      },
    ],
  },
];

const studentStorageKey = "cdeAdmissionsStudents";
const gradeRosterStorageKey = "cdeAdmissionsGradeRoster";
const admissionsProcessStorageKey = "cdeAdmissionsProcessState";
if (!localStorage.getItem("cdeAdmissionsFormsSubmenuReady")) {
  localStorage.setItem("cdeAdmissionsSelectedForm", "dashboard");
  localStorage.setItem("cdeAdmissionsFormsSubmenuReady", "1");
}
let selectedStudentId = localStorage.getItem("cdeAdmissionsSelectedStudent") || "";
let selectedProfileKey = localStorage.getItem("cdeAdmissionsSelectedProfile") || "";
let selectedFormStatus = localStorage.getItem("cdeAdmissionsSelectedFormStatus") || "pending";
let selectedDashboardFormKey = localStorage.getItem("cdeAdmissionsDashboardForm") || formsLibrary[0].key;
let selectedAdmissionsProcess = localStorage.getItem("cdeAdmissionsSelectedProcess") || "new";
let selectedAdmissionsStep = localStorage.getItem("cdeAdmissionsSelectedStep") || "all";
let currentPhotoName = "";
let currentPhotoData = "";

const admissionSteps = {
  new: [
    { key: "inquiry", labelKey: "admissions.step1.new" },
    { key: "forms-sent", labelKey: "admissions.step2.new" },
    { key: "teacher-interview", labelKey: "admissions.step3.new" },
    { key: "decision-letter", labelKey: "admissions.step4.new" },
    { key: "enrolled", labelKey: "admissions.step5.new" },
    { key: "documents", labelKey: "admissions.step6.new" },
    { key: "welcome", labelKey: "admissions.step7.new" },
  ],
  reenrollment: [
    { key: "invitation", labelKey: "admissions.step1.reenrollment" },
    { key: "forms-sent", labelKey: "admissions.step2.reenrollment" },
    { key: "review", labelKey: "admissions.step3.reenrollment" },
    { key: "payment-instructions", labelKey: "admissions.step4.reenrollment" },
    { key: "enrolled", labelKey: "admissions.step5.reenrollment" },
    { key: "documents", labelKey: "admissions.step6.reenrollment" },
    { key: "welcome", labelKey: "admissions.step7.reenrollment" },
  ],
};

const admissionStatusOptions = ["pending", "inProgress", "complete", "denied"];

const invitationTemplate = `Estimadas familias de Casa de las Estrellas,

Con calidez y aprecio por nuestra comunidad educativa, nos complace anunciar que el proceso de reinscripcion para el ciclo lectivo 2026-2027 ha comenzado.

En consideracion al retraso en el envio del formulario de reinscripcion, hemos extendido la fecha limite para la entrega del formulario y el pago de la cuota de inscripcion (matricula) hasta el 1 de mayo. La realizacion de este pago garantiza la reserva del cupo de su hijo(a) para el ano escolar 2026/27.

El proceso de reinscripcion incluye completar el formulario de reinscripcion, realizar el pago de la matricula y entregar los documentos, formularios y contratos requeridos.

Haga clic aqui para iniciar el proceso:
https://www.casadelasestrellas.org/re-enrollment

Les invitamos a completar este proceso a la mayor brevedad posible. Si anticipan algun cambio para el proximo ano o tienen preguntas sobre el proceso, no duden en comunicarse con admisiones: admisiones@casadelasestrellas.org.

Agradecemos profundamente que formen parte esencial de nuestra comunidad educativa.

Con gratitud,
Admisiones`;

const confirmationTemplate = `Estimadas familias,

Les agradecemos por haber enviado su formulario de reinscripcion. Esperamos con ilusion el proximo ano junto a ustedes y sus familias.

Para asegurar formalmente el cupo de su hijo/a para el proximo ciclo escolar, les solicitamos amablemente completar el pago de la matricula antes del 1 de mayo.

Por favor, utilicen el siguiente enlace para realizar su pago (se aplica un recargo del 3.5% por el uso de CompraClik):
https://checkout.baccredomatic.com/LjE2MGI1MjljMTkwNzViNzM1OTBkMzIxNzc0Mzk3OTA0

O bien, puede realizar el pago mediante transferencia bancaria:

La cuenta del colegio es una cuenta de BAC en colones costarricenses. Por favor, guarde esta cuenta como favorita en su banca en linea para futuros pagos.

BAC Credomatic CRC (colones): IBAN CR08010200009668418924

Envie el comprobante de pago a facturacion@casadelasestrellas.org para su correcta aplicacion.

En caso de realizar una transferencia internacional, nuestro banco cobra una comision de $40; por favor, agregue este monto al total.
Codigo SWIFT de BAC San Jose: BSNJCRSJXXX
Datos: Asociacion Educativa Integral Casa de las Estrellas. Cedula juridica: 3-002-745394. Direccion: Playa Garza, 300 mts suroeste del Cafe Estrellitas, Nosara, Nicoya, Guanacaste, Costa Rica.

Si tienen alguna pregunta o necesitan apoyo, estamos a su disposicion.

Con aprecio,
Admisiones`;

function $(selector) {
  return document.querySelector(selector);
}

function field(name) {
  return $("#admissions-form").elements[name] || document.querySelector(`[data-field="${name}"]`);
}

function formValue(name) {
  return field(name)?.value?.trim() || "";
}

function fieldLabel(name) {
  const label = document.querySelector(`[name="${name}"]`)?.closest("label")?.querySelector("span")?.textContent;
  return label || name;
}

function optionLabel(item) {
  return item.description ? `${item.description} (${item.code})` : item.code;
}

function fillSelect(name, items, placeholder = t("select.placeholder")) {
  const select = field(name);
  if (!select) return;
  const current = select.value;
  const seen = new Set();
  const uniqueItems = items.filter((item) => {
    const key = `${item.code}|${item.description}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  select.innerHTML = [`<option value="">${placeholder}</option>`]
    .concat(uniqueItems.map((item) => `<option value="${item.code}">${optionLabel(item)}</option>`))
    .join("");
  if ([...select.options].some((option) => option.value === current)) select.value = current;
}

function selectedCatalog(name, list) {
  const code = formValue(name);
  if (!Array.isArray(list)) return {};
  return list.find((item) => item.code === code) || {};
}

function selectedText(name, list) {
  const selected = selectedCatalog(name, list);
  return selected.description || formValue(name);
}

function calculateAge(dateText) {
  if (!dateText) return "";
  const birth = new Date(`${dateText}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const hasBirthdayPassed = today.getMonth() > birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  if (!hasBirthdayPassed) age -= 1;
  return String(Math.max(age, 0));
}

function splitName(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return { firstName: parts[0] || "", secondName: "", firstLast: "", secondLast: "" };
  if (parts.length === 2) return { firstName: parts[0], secondName: "", firstLast: parts[1], secondLast: "-" };
  if (parts.length === 3) return { firstName: parts[0], secondName: "", firstLast: parts[1], secondLast: parts[2] };
  return {
    firstName: parts.slice(0, -2)[0] || "",
    secondName: parts.slice(1, -2).join(" "),
    firstLast: parts[parts.length - 2],
    secondLast: parts[parts.length - 1],
  };
}

function currentRecord() {
  const names = splitName(formValue("studentName"));
  const tariff = formValue("tariff") || catalogs.tariffTypes?.[0]?.code || "";
  const risk = formValue("risk") || catalogs.riskTypes?.[0]?.code || "";
  return {
    "Vigencia desde": formValue("startDate"),
    "Vigencia hasta": formValue("endDate"),
    "Tipo de identificación": formValue("idType"),
    Identificación: formValue("idNumber"),
    "Primer Apellido": names.firstLast,
    "Segundo Apellido": names.secondLast,
    "Primer Nombre": names.firstName,
    "Segundo Nombre": names.secondName,
    Genero: formValue("gender"),
    "Fecha de Nacimiento": formValue("birthDate"),
    "Correo Electronico": formValue("email"),
    Nacionalidad: formValue("nationality"),
    Provincia: formValue("province"),
    Cantón: formValue("canton"),
    Distrito: formValue("district"),
    "Direccion completa": formValue("address"),
    "Tipo de telefono": formValue("phoneType"),
    Teléfono: formValue("phone").replace(/[^\d+]/g, ""),
    "Tipo tarifa": tariff,
    "Tipo de riesgo": risk,
  };
}

function renderInsTable() {
  const record = currentRecord();
  $("#ins-table thead").innerHTML = `<tr>${insHeaders.map((header) => `<th>${header}</th>`).join("")}</tr>`;
  $("#ins-table tbody").innerHTML = `<tr>${insHeaders.map((header) => `<td>${record[header] || ""}</td>`).join("")}</tr>`;
}

function makeStudentId(data) {
  const source = data.idNumber || data.studentName;
  if (!source) return "draft";
  return source
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formDataObject() {
  const data = {};
  [...$("#admissions-form").elements].forEach((item) => {
    if (!item.name) return;
    if (item.type !== "file") data[item.name] = item.value;
  });
  document.querySelectorAll("[data-field]").forEach((item) => {
    data[item.dataset.field] = item.value;
  });
  data.age = $("#admissions-form").elements.age.value;
  data.childPhotoName = currentPhotoName || data.childPhotoName || "";
  data.childPhotoData = currentPhotoData || data.childPhotoData || "";
  return data;
}

function getStudents() {
  try {
    const students = JSON.parse(localStorage.getItem(studentStorageKey) || "[]");
    return Array.isArray(students) ? students : [];
  } catch (error) {
    return [];
  }
}

function setStudents(students) {
  localStorage.setItem(studentStorageKey, JSON.stringify(students));
}

function documentStateKey(studentId = currentStudentId()) {
  return `cdeAdmissionsDocuments:${studentId || "draft"}`;
}

function currentStudentId() {
  const data = formDataObject();
  return selectedStudentId || makeStudentId(data);
}

function recordValue(record, name) {
  return record?.data?.[name] || "";
}

function missingFieldsForRecord(record, fields) {
  return fields.filter((name) => !recordValue(record, name));
}

function insMissingFieldsForRecord(record) {
  return ["studentName", "birthDate", "gender", "idType", "idNumber", "nationality", "province", "canton", "district", "address", "phoneType", "phone", "email"].filter(
    (name) => !recordValue(record, name),
  );
}

function documentCountForRecord(record) {
  const docs = record?.documents || {};
  return documentChecklist.filter((_, index) => docs[index] === "Completo" || docs[index] === "No aplica").length;
}

function analyzeStudent(record) {
  const missingProfile = missingFieldsForRecord(record, requiredProfileFields);
  const missingIns = insMissingFieldsForRecord(record);
  const docsComplete = documentCountForRecord(record);
  const profileProgress = Math.round(((requiredProfileFields.length - missingProfile.length) / requiredProfileFields.length) * 100);
  const pending = [];
  if (missingProfile.length) pending.push({ key: "pending.profileFields", count: missingProfile.length });
  if (missingIns.length) pending.push({ key: "pending.insFields", count: missingIns.length });
  if (docsComplete < documentChecklist.length) pending.push({ key: "pending.documents", count: documentChecklist.length - docsComplete });
  return {
    profileProgress,
    docsComplete,
    missingProfile,
    missingIns,
    pending,
    ready: pending.length === 0,
  };
}

function currentDraftRecord() {
  const data = formDataObject();
  return {
    id: currentStudentId(),
    data,
    documents: documentState(),
    updatedAt: new Date().toISOString(),
    isDraft: true,
  };
}

function saveCurrentStudentRecord() {
  const data = formDataObject();
  if (!data.studentName && !data.idNumber) return null;
  const previousId = selectedStudentId;
  const id = selectedStudentId || makeStudentId(data);
  selectedStudentId = id;
  localStorage.setItem("cdeAdmissionsSelectedStudent", selectedStudentId);
  const existingDocs = documentState(id);
  const draftDocs = previousId ? {} : documentState("draft");
  const record = {
    id,
    data,
    documents: Object.keys(existingDocs).length ? existingDocs : draftDocs,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(documentStateKey(id), JSON.stringify(record.documents));
  const students = getStudents();
  const index = students.findIndex((student) => student.id === id);
  if (index >= 0) students[index] = record;
  else students.unshift(record);
  setStudents(students);
  return record;
}

function loadStudentRecord(studentId) {
  const record = getStudents().find((student) => student.id === studentId);
  if (!record) return;
  selectedStudentId = studentId;
  currentPhotoName = record.data.childPhotoName || "";
  currentPhotoData = record.data.childPhotoData || "";
  localStorage.setItem("cdeAdmissionsSelectedStudent", selectedStudentId);
  Object.entries(record.data || {}).forEach(([key, value]) => {
    const item = field(key);
    if (item && item.type !== "file") item.value = value;
  });
  localStorage.setItem("cdeAdmissionsDraft", JSON.stringify(record.data || {}));
  localStorage.setItem(documentStateKey(studentId), JSON.stringify(record.documents || {}));
  updateLocationSelects();
  $("#admissions-form").elements.age.value = calculateAge(formValue("birthDate"));
  renderAllViews();
  document.querySelector('[data-view="profile"]').click();
}

function documentState(studentId = currentStudentId()) {
  try {
    return JSON.parse(localStorage.getItem(documentStateKey(studentId)) || localStorage.getItem("cdeAdmissionsDocuments") || "{}");
  } catch (error) {
    return {};
  }
}

function saveDocumentState(index, value) {
  const state = documentState();
  state[index] = value;
  localStorage.setItem(documentStateKey(), JSON.stringify(state));
}

function documentsCompletedCount() {
  const state = documentState();
  return documentChecklist.filter((_, index) => state[index] === "Completo" || state[index] === "No aplica").length;
}

function parseCsv(text) {
  const rows = [];
  let cell = "";
  let row = [];
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (cell || row.length) {
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
  }
  return rows;
}

function normalizeHeader(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "");
}

function headerIndex(headers, names) {
  const normalized = headers.map(normalizeHeader);
  return names.map(normalizeHeader).map((name) => normalized.indexOf(name)).find((index) => index >= 0) ?? -1;
}

function isUnconfirmedStatus(value) {
  const text = String(value || "").toLowerCase();
  return /no|pend|sin|rojo|rosa|pink|red|unconfirmed/.test(text);
}

function getGradeRoster() {
  try {
    const roster = JSON.parse(localStorage.getItem(gradeRosterStorageKey) || "[]");
    if (Array.isArray(roster) && roster.length > 5) return roster;
    return window.CDE_GRADE_ROSTER_2026 || [];
  } catch (error) {
    return window.CDE_GRADE_ROSTER_2026 || [];
  }
}

function setGradeRoster(roster) {
  localStorage.setItem(gradeRosterStorageKey, JSON.stringify(roster));
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function rosterKey(item) {
  return `roster:${item.sourceSheet || item.grade || "grade"}:${item.sourceRow || normalizeText(item.name).replace(/\s+/g, "-")}`;
}

function studentCategory(item = {}, savedData = {}) {
  const text = [item.notes, item.matricula, item.reEnrollment, item.sourceColor, savedData.category, savedData.studentType].join(" ").toLowerCase();
  if (/staff/.test(text)) return "staff";
  if (/beca|scholarship/.test(text)) return "scholarship";
  return "regular";
}

function categoryLabel(category) {
  if (category === "staff") return t("category.staff");
  if (category === "scholarship") return t("category.scholarship");
  return t("category.regular");
}

function studentFullName(data) {
  return String(data?.studentName || `${data?.firstName || ""} ${data?.lastName || ""}`).trim();
}

function studentInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return `${parts[0]?.[0] || "?"}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`;
}

function studentAvatar(record) {
  const name = record.data.studentName || t("status.noName");
  if (record.data.childPhotoData) {
    return `<span class="student-avatar"><img src="${record.data.childPhotoData}" alt="${name}" /></span>`;
  }
  return `<span class="student-avatar avatar-initials" aria-label="${name}">${studentInitials(name).toUpperCase()}</span>`;
}

function studentCell(record) {
  return `
    <div class="student-cell">
      ${studentAvatar(record)}
      <strong>${record.data.studentName || t("status.noName")}</strong>
    </div>
  `;
}

function savedStudentForRoster(item) {
  const rosterName = normalizeText(item.name);
  return getStudents().find((student) => normalizeText(studentFullName(student.data)) === rosterName);
}

function rosterToProfileRecord(item) {
  const saved = savedStudentForRoster(item);
  const data = {
    ...(saved?.data || {}),
    studentName: saved?.data?.studentName || item.name || "",
    firstName: item.firstName || "",
    lastName: item.lastName || "",
    birthDate: saved?.data?.birthDate || item.birthDate || "",
    grade: saved?.data?.grade || item.grade || "",
    allergies: saved?.data?.allergies || item.allergies || "",
    countryOrigin: saved?.data?.countryOrigin || item.country || "",
    primaryLanguage: saved?.data?.primaryLanguage || item.language || "",
    guardianName: saved?.data?.guardianName || item.guardian || "",
    email: saved?.data?.email || item.email || "",
    phone: saved?.data?.phone || item.phone || "",
    idNumber: saved?.data?.idNumber || item.idNumber || "",
  };
  data.studentCategory = studentCategory(item, saved?.data || {});
  return {
    key: rosterKey(item),
    source: "roster",
    roster: item,
    saved,
    data,
    documents: saved?.documents || {},
  };
}

function savedToProfileRecord(student) {
  const data = student.data || {};
  data.studentCategory = studentCategory({}, data);
  return {
    key: `saved:${student.id}`,
    source: "saved",
    saved: student,
    data,
    documents: student.documents || {},
  };
}

function profileRecords() {
  const rosterRecords = getGradeRoster().map(rosterToProfileRecord);
  const rosterNames = new Set(rosterRecords.map((record) => normalizeText(studentFullName(record.data))));
  const savedOnly = getStudents()
    .filter((student) => !rosterNames.has(normalizeText(studentFullName(student.data))))
    .map(savedToProfileRecord);
  return [...rosterRecords, ...savedOnly];
}

function getAdmissionsProcessState() {
  try {
    const state = JSON.parse(localStorage.getItem(admissionsProcessStorageKey) || "{}");
    return state && typeof state === "object" ? state : {};
  } catch (error) {
    return {};
  }
}

function setAdmissionsProcessState(state) {
  localStorage.setItem(admissionsProcessStorageKey, JSON.stringify(state));
}

function admissionProcessForRecord(record) {
  const savedProcess = getAdmissionsProcessState()[record.key]?.process;
  if (savedProcess) return savedProcess;
  return record.source === "saved" ? "new" : "reenrollment";
}

function defaultAdmissionProgress(record, processKey) {
  const analysis = analyzeStudent(record);
  const confirmed = record.roster?.confirmed !== false;
  const formComplete = ["1", "1.0"].includes(String(record.roster?.reEnrollment || "")) || Boolean(record.saved);
  const docsComplete = analysis.docsComplete >= documentChecklist.length;
  if (processKey === "new") {
    if (docsComplete && confirmed) return { step: "welcome", status: "complete" };
    if (confirmed && formComplete) return { step: "documents", status: "inProgress" };
    if (formComplete) return { step: "forms-sent", status: "inProgress" };
    return { step: "inquiry", status: "pending" };
  }
  if (!confirmed) return { step: "invitation", status: "pending" };
  if (!formComplete) return { step: "forms-sent", status: "pending" };
  if (docsComplete) return { step: "welcome", status: "complete" };
  return { step: "documents", status: "inProgress" };
}

function admissionProgressForRecord(record, processKey = admissionProcessForRecord(record)) {
  const saved = getAdmissionsProcessState()[record.key] || {};
  const fallback = defaultAdmissionProgress(record, processKey);
  return {
    process: saved.process || processKey,
    step: saved.step || fallback.step,
    status: saved.status || fallback.status,
    note: saved.note || "",
  };
}

function saveAdmissionProgress(recordKey, updates) {
  const state = getAdmissionsProcessState();
  const current = state[recordKey] || {};
  state[recordKey] = { ...current, ...updates };
  setAdmissionsProcessState(state);
}

function admissionStepLabel(processKey, stepKey) {
  const step = (admissionSteps[processKey] || admissionSteps.new).find((item) => item.key === stepKey);
  return step ? t(step.labelKey) : stepKey;
}

function admissionRecords(processKey = selectedAdmissionsProcess) {
  return profileRecords().filter((record) => admissionProcessForRecord(record) === processKey);
}

function selectedProfileRecord() {
  const records = profileRecords();
  return records.find((record) => record.key === selectedProfileKey) || null;
}

function importGradeRosterCsv(text) {
  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const headers = rows[0];
  const nameIndex = headerIndex(headers, ["estudiante", "student", "nombre", "name", "studentname"]);
  const gradeIndex = headerIndex(headers, ["grado", "grade", "nivel", "level"]);
  const statusIndex = headerIndex(headers, ["estado", "status", "confirmado", "confirmed"]);
  const notesIndex = headerIndex(headers, ["notas", "notes", "observaciones", "comments"]);
  const roster = rows
    .slice(1)
    .map((row) => {
      const statusText = statusIndex >= 0 ? row[statusIndex] : "";
      const confirmed = statusIndex >= 0 ? !isUnconfirmedStatus(statusText) : true;
      return {
        name: row[nameIndex] || row[0] || "",
        grade: gradeIndex >= 0 ? row[gradeIndex] : "",
        confirmed,
        status: confirmed ? "confirmed" : "notConfirmed",
        notes: notesIndex >= 0 ? row[notesIndex] : statusText,
      };
    })
    .filter((item) => item.name);
  setGradeRoster(roster);
  return roster;
}

function renderGradeRoster() {
  const roster = getGradeRoster();
  const byGrade = roster.reduce((acc, item) => {
    const grade = item.grade || "Sin grado";
    acc[grade] ||= { total: 0, unconfirmed: 0 };
    acc[grade].total += 1;
    if (!item.confirmed) acc[grade].unconfirmed += 1;
    return acc;
  }, {});
  $("#grade-summary").innerHTML = roster.length
    ? Object.entries(byGrade)
        .map(([grade, totals]) => `<div><strong>${grade}</strong><span>${t("grades.summary", { total: totals.total, unconfirmed: totals.unconfirmed })}</span></div>`)
        .join("")
    : `<div><strong>${t("status.noRosterSummary")}</strong><span>${t("status.importRosterHelp")}</span></div>`;
  $("#grade-roster-body").innerHTML = roster.length
    ? roster
        .map(
          (item) => `
            <tr class="${item.confirmed ? "confirmed" : "unconfirmed"}">
              <td>${item.name}</td>
              <td>${item.grade || "-"}</td>
              <td>${item.confirmed ? t("status.confirmed") : t("status.notConfirmed")}</td>
              <td>${categoryLabel(studentCategory(item))}</td>
              <td>${item.matricula || "-"}</td>
              <td>${item.reEnrollment || "-"}</td>
              <td>${item.guardian || "-"}</td>
              <td>${item.email || "-"}</td>
              <td>${item.notes || "-"}</td>
            </tr>
          `,
        )
        .join("")
    : `<tr><td colspan="9">${t("status.noRoster")}</td></tr>`;
}

function renderDocuments() {
  const state = documentState();
  $("#documents-body").innerHTML = documentChecklist
    .map((doc, index) => {
      const selected = state[index] || "Pendiente";
      const options = documentStatuses
        .map((status) => `<option value="${status}" ${status === selected ? "selected" : ""}>${t(`docStatus.${status}`)}</option>`)
        .join("");
      return `
        <tr>
          <td>${doc.name}</td>
          <td><select data-doc-index="${index}">${options}</select></td>
          <td>${doc.owner}</td>
          <td>${doc.note}</td>
        </tr>
      `;
    })
    .join("");
}

function renderProfileGradeFilter(records) {
  const select = $("#profile-grade-filter");
  if (!select) return;
  const current = select.value;
  const grades = [...new Set(records.map((record) => record.data.grade || record.roster?.grade || "").filter(Boolean))].sort();
  select.innerHTML = [`<option value="">${t("profile.allGrades")}</option>`]
    .concat(grades.map((grade) => `<option value="${grade}">${grade}</option>`))
    .join("");
  if (grades.includes(current)) select.value = current;
}

function profileRecordHaystack(record) {
  return [
    record.data.studentName,
    record.data.firstName,
    record.data.lastName,
    record.data.grade,
    record.data.guardianName,
    record.data.email,
    record.roster?.status,
    record.roster?.notes,
  ]
    .join(" ")
    .toLowerCase();
}

function renderProfileBrowser() {
  const records = profileRecords();
  const query = ($("#profile-search")?.value || "").toLowerCase().trim();
  const grade = $("#profile-grade-filter")?.value || "";
  renderProfileGradeFilter(records);
  if (grade && $("#profile-grade-filter")) $("#profile-grade-filter").value = grade;
  const visible = records.filter((record) => {
    const matchesSearch = !query || profileRecordHaystack(record).includes(query);
    const matchesGrade = !grade || record.data.grade === grade || record.roster?.grade === grade;
    return matchesSearch && matchesGrade;
  });
  $("#profile-students-body").innerHTML = visible.length
    ? visible
        .map((record) => {
          const selected = record.key === selectedProfileKey ? "selected" : "";
          const confirmed = record.roster?.confirmed ?? true;
          return `
            <tr class="${confirmed ? "confirmed" : "unconfirmed"} ${selected}">
              <td>${studentCell(record)}</td>
              <td>${record.data.grade || "-"}</td>
              <td>${confirmed ? t("status.confirmed") : t("status.notConfirmed")}</td>
              <td>${categoryLabel(record.data.studentCategory)}</td>
              <td>${record.data.guardianName || "-"}</td>
              <td class="row-actions">
                <button type="button" data-select-profile="${record.key}">${t("table.preview")}</button>
                <button type="button" data-download-profile="${record.key}">${t("action.downloadProfile")}</button>
              </td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="6">${t("profile.noResults")}</td></tr>`;
}

function documentStatusForProfile(record, index) {
  return record?.documents?.[index] || "Pendiente";
}

function renderProfileDocumentsPanel(record) {
  if (!record) {
    $("#selected-profile-title").textContent = t("profile.detailTitle");
    $("#selected-profile-subtitle").textContent = t("profile.detailHelp");
    $("#profile-documents-panel").innerHTML = `<p class="helper">${t("profile.selectStudent")}</p>`;
    return;
  }
  const pending = documentChecklist.filter((_, index) => {
    const status = documentStatusForProfile(record, index);
    return status !== "Completo" && status !== "No aplica";
  });
  const completeCount = documentChecklist.length - pending.length;
  $("#selected-profile-title").textContent = `${t("profile.detailTitle")}: ${record.data.studentName || t("status.noName")}`;
  $("#selected-profile-subtitle").textContent = `${record.data.grade || "-"} · ${record.roster?.confirmed === false ? t("status.notConfirmed") : t("status.confirmed")}`;
  $("#profile-documents-panel").innerHTML = `
    <div class="document-summary">
      <div><strong>${completeCount}/${documentChecklist.length}</strong><span>${t("profile.documentsComplete")}</span></div>
      <div><strong>${pending.length}</strong><span>${t("profile.documentsPending")}</span></div>
    </div>
    ${
      pending.length
        ? `<ul class="pending-list">${pending.map((doc) => `<li>${doc.name}</li>`).join("")}</ul>`
        : `<p class="helper">${t("profile.noPendingDocuments")}</p>`
    }
  `;
}

function renderAdmissionsStepFilter() {
  const select = $("#admissions-step-filter");
  if (!select) return;
  const current = selectedAdmissionsStep;
  const options = [`<option value="all">${t("admissions.allSteps")}</option>`].concat(
    admissionSteps[selectedAdmissionsProcess].map((step, index) => `<option value="${step.key}">Step ${index + 1}. ${t(step.labelKey)}</option>`),
  );
  select.innerHTML = options.join("");
  select.value = options.some((option) => option.includes(`value="${current}"`)) ? current : "all";
}

function renderAdmissionsProcess() {
  const records = admissionRecords();
  const query = ($("#admissions-search")?.value || "").toLowerCase().trim();
  renderAdmissionsStepFilter();
  document.querySelectorAll("[data-admission-process]").forEach((button) => {
    button.classList.toggle("active", button.dataset.admissionProcess === selectedAdmissionsProcess);
  });
  const enriched = records.map((record) => ({ record, progress: admissionProgressForRecord(record, selectedAdmissionsProcess) }));
  const visible = enriched.filter(({ record, progress }) => {
    const haystack = [
      record.data.studentName,
      record.data.grade,
      record.data.guardianName,
      record.data.email,
      record.roster?.notes,
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    const matchesStep = selectedAdmissionsStep === "all" || progress.step === selectedAdmissionsStep;
    return matchesSearch && matchesStep;
  });
  const completed = enriched.filter(({ progress }) => progress.status === "complete").length;
  const enrolled = enriched.filter(({ progress }) => progress.step === "enrolled" || progress.step === "documents" || progress.step === "welcome").length;
  const waiting = enriched.filter(({ progress }) => progress.status !== "complete").length;
  $("#admissions-summary").innerHTML = [
    [t("admissions.summaryTotal"), records.length],
    [t("admissions.summaryWaiting"), waiting],
    [t("admissions.summaryComplete"), completed],
    [t("admissions.summaryEnrolled"), enrolled],
  ]
    .map(([label, value]) => `<div><strong>${value}</strong><span>${label}</span></div>`)
    .join("");

  $("#admissions-stepper").innerHTML = admissionSteps[selectedAdmissionsProcess]
    .map((step, index) => {
      const count = enriched.filter(({ progress }) => progress.step === step.key).length;
      const active = selectedAdmissionsStep === step.key ? "active" : "";
      return `
        <button class="${active}" type="button" data-admission-step="${step.key}">
          <span>Step ${index + 1}</span>
          <strong>${t(step.labelKey)}</strong>
          <em>${count}</em>
        </button>
      `;
    })
    .join("");

  $("#admissions-list-title").textContent = selectedAdmissionsProcess === "new" ? t("admissions.newStudents") : t("admissions.reEnrollment");
  $("#admissions-list-help").textContent =
    selectedAdmissionsStep === "all"
      ? t("admissions.listHelp")
      : `${visible.length} - ${admissionStepLabel(selectedAdmissionsProcess, selectedAdmissionsStep)}`;
  $("#admissions-body").innerHTML = visible.length
    ? visible
        .map(({ record, progress }) => {
          const steps = admissionSteps[selectedAdmissionsProcess]
            .map((step, index) => `<option value="${step.key}" ${step.key === progress.step ? "selected" : ""}>Step ${index + 1}. ${t(step.labelKey)}</option>`)
            .join("");
          const statuses = admissionStatusOptions
            .map((status) => `<option value="${status}" ${status === progress.status ? "selected" : ""}>${t(`admissions.${status}`)}</option>`)
            .join("");
          return `
            <tr>
              <td>${studentCell(record)}</td>
              <td>${record.data.grade || "-"}</td>
              <td><select data-admission-step-record="${record.key}">${steps}</select></td>
              <td><select data-admission-status-record="${record.key}">${statuses}</select></td>
              <td>${record.data.guardianName || record.data.motherName || record.data.fatherName || "-"}</td>
              <td>${record.data.email || "-"}</td>
              <td class="row-actions">
                <button type="button" data-admission-profile="${record.key}">${t("admissions.openProfile")}</button>
                <button type="button" data-admission-email="${record.key}">${t("admissions.sendEmail")}</button>
              </td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="7">${t("admissions.noStudents")}</td></tr>`;
}

function admissionEmailText(processKey, stepKey, record) {
  const student = record?.data?.studentName || "su hijo/a";
  const stepLabel = admissionStepLabel(processKey, stepKey);
  if (stepKey === "inquiry") {
    return `Estimadas familias,\n\nGracias por contactar a Casa de las Estrellas. Nos encantaria agendar una llamada de Calendly para conocer mas sobre ${student} y explicar el proceso de admision.\n\nCon aprecio,\nAdmisiones`;
  }
  if (stepKey === "forms-sent") {
    return `Estimadas familias,\n\nAdjuntamos/compartimos el formulario correspondiente y el Teacher Form para continuar el proceso de admision de ${student}. Por favor completen los documentos pendientes cuando les sea posible.\n\nCon aprecio,\nAdmisiones`;
  }
  if (stepKey === "teacher-interview" || stepKey === "review") {
    return `Estimadas familias,\n\nEl siguiente paso para ${student} es coordinar la entrevista/revision con el equipo docente. Les compartiremos opciones de horario para avanzar.\n\nCon aprecio,\nAdmisiones`;
  }
  if (stepKey === "decision-letter" || stepKey === "payment-instructions") {
    return `Estimadas familias,\n\nLes compartimos la actualizacion del proceso de ${student}. En este paso enviamos la carta de aceptacion o respuesta formal, junto con las instrucciones para completar el pago de matricula si corresponde.\n\nCon aprecio,\nAdmisiones`;
  }
  if (stepKey === "enrolled") {
    return `Estimadas familias,\n\nHemos recibido el pago de matricula de ${student}. El cupo queda reservado y continuaremos con documentos, contratos y formularios requeridos.\n\nCon aprecio,\nAdmisiones`;
  }
  if (stepKey === "documents") {
    return `Estimadas familias,\n\nEstamos revisando los formularios, documentos y contratos pendientes para el expediente de ${student}. Les agradecemos enviarnos cualquier requisito faltante.\n\nCon aprecio,\nAdmisiones`;
  }
  if (stepKey === "welcome") {
    return `Estimadas familias,\n\nNos alegra dar la bienvenida a ${student} a Casa de las Estrellas para el ciclo 2026/27. Pronto compartiremos informacion importante para el inicio del ano escolar.\n\nCon aprecio,\nAdmisiones`;
  }
  return `Estimadas familias,\n\nLes escribimos sobre el siguiente paso del proceso de admision: ${stepLabel}.\n\nCon aprecio,\nAdmisiones`;
}

function admissionMailto(records, processKey, stepKey) {
  const emails = records.map((record) => record.data.email).filter(Boolean);
  const subject = encodeURIComponent(`Casa de las Estrellas - ${admissionStepLabel(processKey, stepKey)}`);
  const bodyRecord = records[0] || {};
  const body = encodeURIComponent(admissionEmailText(processKey, stepKey, bodyRecord));
  return records.length > 1
    ? `mailto:?bcc=${encodeURIComponent(emails.join(","))}&subject=${subject}&body=${body}`
    : `mailto:${encodeURIComponent(emails[0] || "")}?subject=${subject}&body=${body}`;
}

function completenessPercent(fields, record = currentDraftRecord()) {
  const complete = fields.filter((name) => Boolean(recordValue(record, name))).length;
  return Math.round((complete / fields.length) * 100);
}

function insMissingFields() {
  return insMissingFieldsForRecord(currentDraftRecord());
}

function renderDashboardPanels(stats) {
  const insPending = stats.allRecords.filter((record) => analyzeStudent(record).missingIns.length).length;
  const actions = [
    { label: `${stats.formsIncomplete} ${t("dashboard.formsIncomplete").toLowerCase()}`, count: stats.formsIncomplete, target: "forms", icon: "📄" },
    { label: `${stats.documentsPending} ${t("dashboard.docsPending").toLowerCase()}`, count: stats.documentsPending, target: "docs", icon: "📁" },
    { label: `${insPending} ${t("dashboard.insPending").toLowerCase()}`, count: insPending, target: "ins", icon: "🛡" },
    { label: `${stats.scholarship} ${t("dashboard.scholarshipRequests").toLowerCase()}`, count: stats.scholarship, target: "scholarship", icon: "🏅" },
  ];
  $("#dashboard-pending-actions").innerHTML = actions
    .map(
      (item) => `
        <button type="button" data-dashboard-filter="${item.target}">
          <span>${item.icon}</span>
          <strong>${item.label}</strong>
          <em>${item.count}</em>
        </button>
      `,
    )
    .join("");

  const funnelRows = [
    [t("dashboard.funnelStarted"), stats.allRecords.length],
    [t("dashboard.funnelComplete"), stats.allRecords.length - stats.formsIncomplete],
    [t("dashboard.funnelEvaluation"), stats.documentsPending],
    [t("dashboard.funnelApproved"), stats.readyCount],
    [t("dashboard.enrolled"), stats.enrolled],
  ];
  $("#admissions-funnel").innerHTML = funnelRows
    .map(([label, value]) => {
      const pct = stats.allRecords.length ? Math.round((value / stats.allRecords.length) * 100) : 0;
      return `<div><span>${label}</span><strong>${value}</strong><em>${pct}%</em></div>`;
    })
    .join("");

  const dietary = stats.allRecords.filter((record) => record.data.allergies && !/^no|none|ninguna?$/i.test(record.data.allergies.trim())).length;
  const departments = [
    { name: "Cocina", note: "Restricciones alimenticias", value: dietary, target: "profile", icon: "🍴" },
    { name: "INS", note: "Estudiantes pendientes", value: insPending, target: "ins", icon: "🛡" },
    { name: "Finanzas", note: "Becas en revision", value: stats.scholarship, target: "scholarship", icon: "💰" },
    { name: "Direccion", note: "No confirmados", value: stats.allRecords.filter((record) => record.roster?.confirmed === false).length, target: "enrolled", icon: "🏫" },
  ];
  $("#department-list").innerHTML = departments
    .map(
      (item) => `
        <button type="button" data-dashboard-filter="${item.target}">
          <span>${item.icon}</span>
          <strong>${item.name}</strong>
          <small>${item.note}</small>
          <em>${item.value}</em>
        </button>
      `,
    )
    .join("");
}

function renderDashboard() {
  const allRecords = profileRecords();
  const query = ($("#student-search")?.value || "").toLowerCase().trim();
  const filter = $("#student-filter")?.value || "forms";
  const analyzed = allRecords.map((record) => ({ record, analysis: analyzeStudent(record) }));
  const visible = analyzed.filter(({ record, analysis }) => {
    const haystack = [
      record.data.studentName,
      record.data.grade,
      record.data.guardianName,
      record.data.email,
      record.data.motherName,
      record.data.fatherName,
      record.roster?.notes,
    ]
      .join(" ")
      .toLowerCase();
    const category = record.data.studentCategory;
    const formIncomplete = !record.roster?.reEnrollment || !["1", "1.0"].includes(String(record.roster.reEnrollment));
    const docsIncomplete = analysis.docsComplete < documentChecklist.length;
    const notEnrolled = record.roster?.confirmed === false;
    const matchesSearch = !query || haystack.includes(query);
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !analysis.ready) ||
      (filter === "ready" && analysis.ready) ||
      (filter === "scholarship" && category === "scholarship") ||
      (filter === "forms" && formIncomplete) ||
      (filter === "docs" && docsIncomplete) ||
      (filter === "notEnrolled" && notEnrolled) ||
      (filter === "enrolled" && record.roster?.confirmed !== false) ||
      (filter === "drive" && record.saved);
    return matchesSearch && matchesFilter;
  });
  const pendingCount = analyzed.filter(({ analysis }) => !analysis.ready).length;
  const readyCount = analyzed.filter(({ analysis }) => analysis.ready).length;
  const firstPending = analyzed.find(({ analysis }) => !analysis.ready);
  const formsIncomplete = allRecords.filter((record) => !record.roster?.reEnrollment || !["1", "1.0"].includes(String(record.roster.reEnrollment))).length;
  const enrolled = allRecords.filter((record) => record.roster?.confirmed !== false).length;
  const scholarship = allRecords.filter((record) => record.data.studentCategory === "scholarship").length;
  const driveCreated = allRecords.filter((record) => Boolean(record.saved)).length;
  const documentsPending = analyzed.filter(({ analysis }) => analysis.docsComplete < documentChecklist.length).length;

  $("#total-students").textContent = String(allRecords.length);
  $("#forms-incomplete").textContent = String(formsIncomplete);
  $("#docs-pending").textContent = String(documentsPending);
  $("#enrolled-students").textContent = String(enrolled);
  $("#scholarship-students").textContent = String(scholarship);
  $("#drive-created").textContent = String(driveCreated);
  renderDashboardPanels({ allRecords, pendingCount, readyCount, formsIncomplete, documentsPending, enrolled, scholarship, driveCreated });
  document.querySelectorAll("[data-dashboard-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.dashboardFilter === filter);
  });
  $("#students-body").innerHTML = visible.length
    ? visible
        .map(({ record, analysis }) => {
          const pendingText = analysis.ready ? t("status.complete") : analysis.pending.map((item) => t(item.key, { count: item.count })).join(", ");
          const rowClass = analysis.ready ? "ready" : "pending";
          return `
            <tr class="${rowClass}">
              <td>${studentCell(record)}</td>
              <td>${record.data.grade || "-"}</td>
              <td>${record.data.guardianName || record.data.motherName || record.data.fatherName || "-"}</td>
              <td>${analysis.profileProgress}%</td>
              <td>${analysis.docsComplete}/${documentChecklist.length}</td>
              <td>${analysis.missingIns.length ? t("status.pending") : t("status.ready")}</td>
              <td>${pendingText}</td>
              <td><button type="button" data-open-student="${record.id}">${t("table.open")}</button></td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="8">${t("status.noMatches")}</td></tr>`;
}

function profileValue(name, fallback = "Pendiente", record = selectedProfileRecord()) {
  return record?.data?.[name] || formValue(name) || (fallback === "Pendiente" ? t("status.pending") : fallback);
}

function renderProfile() {
  const record = selectedProfileRecord();
  renderProfileDocumentsPanel(record);
  if (!record) {
    $("#student-profile").innerHTML = "";
    return;
  }
  const photoName = currentPhotoName || t("profile.photoDriveOnly");
  const groups = [
    {
      title: t("profile.basic"),
      rows: [
        [t("profile.studentName"), profileValue("studentName", "Pendiente", record)],
        [t("profile.dob"), profileValue("birthDate", "Pendiente", record)],
        [t("field.age"), profileValue("age", "Pendiente", record)],
        [t("profile.gender"), record?.data?.gender || selectedText("gender", catalogs.genders || []) || t("status.pending")],
        [t("profile.gradeLevel"), profileValue("grade", "Pendiente", record)],
        [t("profile.studentCategory"), categoryLabel(record?.data?.studentCategory)],
        [t("profile.addressNosara"), profileValue("address", "Pendiente", record)],
        [t("profile.countryOrigin"), record?.data?.countryOrigin || selectedText("countryOrigin", catalogs.nationalities || []) || t("status.pending")],
        [t("profile.primaryLanguage"), profileValue("primaryLanguage", "Pendiente", record)],
        [t("profile.secondaryLanguage"), profileValue("secondaryLanguage", "Pendiente", record)],
        [t("profile.currentPhoto"), photoName],
      ],
    },
    {
      title: t("profile.health"),
      rows: [
        [t("profile.emergencyContact"), profileValue("emergencyContact", "Pendiente", record)],
        [t("profile.emergencyPhone"), profileValue("emergencyPhone", "Pendiente", record)],
        [t("profile.doctorName"), profileValue("doctorName", "Pendiente", record)],
        [t("profile.doctorPhone"), profileValue("doctorPhone", "Pendiente", record)],
        [t("profile.siblings"), profileValue("siblings", "Pendiente", record)],
        [t("profile.allergies"), profileValue("allergies", "Pendiente", record)],
        [t("profile.mepNotes"), profileValue("mepNotes", "Pendiente", record)],
      ],
    },
    {
      title: t("profile.parents"),
      rows: [
        [t("profile.primaryGuardian"), profileValue("guardianName", "Pendiente", record)],
        [t("profile.parentAddress"), profileValue("parentAddress", "Pendiente", record)],
        [t("profile.motherName"), profileValue("motherName", "Pendiente", record)],
        [t("profile.motherId"), profileValue("motherId", "Pendiente", record)],
        [t("profile.motherPhone"), profileValue("motherPhone", "Pendiente", record)],
        [t("profile.fatherName"), profileValue("fatherName", "Pendiente", record)],
        [t("profile.fatherId"), profileValue("fatherId", "Pendiente", record)],
        [t("profile.fatherPhone"), profileValue("fatherPhone", "Pendiente", record)],
        [t("field.email"), profileValue("email", "Pendiente", record)],
        [t("field.phone"), profileValue("phone", "Pendiente", record)],
      ],
    },
  ];
  $("#student-profile").innerHTML = groups
    .map(
      (group) => `
        <section class="card profile-card">
          <h3>${group.title}</h3>
          ${group.rows.map(([label, value]) => `<div class="profile-row"><span>${label}</span><strong>${value}</strong></div>`).join("")}
        </section>
      `,
    )
    .join("");
}

function renderFormField(field, formKey, sectionIndex, fieldIndex) {
  const fieldId = `${formKey}-${sectionIndex}-${fieldIndex}`;
  const requiredBadge = field.required ? `<em>${t("formsHub.required")}</em>` : `<small>${t("formsHub.optional")}</small>`;
  const fieldClass = field.wide || ["textarea", "ratingWithComments", "document", "checkbox"].includes(field.type) ? "form-library-field wide" : "form-library-field";
  if (field.type === "select") {
    return `
      <label class="${fieldClass}" for="${fieldId}">
        <span>${field.label} ${requiredBadge}</span>
        <select id="${fieldId}">
          <option value=""></option>
          ${(field.options || []).map((option) => `<option>${option}</option>`).join("")}
        </select>
      </label>
    `;
  }
  if (field.type === "textarea") {
    return `
      <label class="${fieldClass}" for="${fieldId}">
        <span>${field.label} ${requiredBadge}</span>
        <textarea id="${fieldId}" rows="3"></textarea>
      </label>
    `;
  }
  if (field.type === "checkbox") {
    return `
      <label class="${fieldClass} checkbox-field" for="${fieldId}">
        <input id="${fieldId}" type="checkbox" />
        <span>${field.label} ${requiredBadge}</span>
      </label>
    `;
  }
  if (field.type === "file") {
    return `
      <label class="${fieldClass}" for="${fieldId}">
        <span>${field.label} ${requiredBadge}</span>
        <input id="${fieldId}" type="file" />
      </label>
    `;
  }
  if (field.type === "document") {
    return `
      <div class="form-library-field document-field">
        <label for="${fieldId}-check">
          <input id="${fieldId}-check" type="checkbox" />
          <span>${field.label}</span>
        </label>
        <label for="${fieldId}-file">
          <span>${t("formsHub.upload")}</span>
          <input id="${fieldId}-file" type="file" />
        </label>
      </div>
    `;
  }
  if (field.type === "rating" || field.type === "ratingWithComments") {
    return `
      <div class="${fieldClass}">
        <label for="${fieldId}">
          <span>${field.label} ${requiredBadge}</span>
          <select id="${fieldId}">
            <option value=""></option>
            ${teacherRatingOptions.map((option) => `<option>${option}</option>`).join("")}
          </select>
        </label>
        ${field.type === "ratingWithComments" ? `<label for="${fieldId}-comments"><span>${t("formsHub.comments")}</span><textarea id="${fieldId}-comments" rows="2"></textarea></label>` : ""}
      </div>
    `;
  }
  return `
    <label class="${fieldClass}" for="${fieldId}">
      <span>${field.label} ${requiredBadge}</span>
      <input id="${fieldId}" type="${field.type || "text"}" placeholder="${field.placeholder || ""}" />
    </label>
  `;
}

function formStatusForRecord(formKey, record) {
  const isConfirmed = record.roster?.confirmed !== false;
  const reEnrollmentComplete = ["1", "1.0"].includes(String(record.roster?.reEnrollment || ""));
  const documentsComplete = analyzeStudent(record).docsComplete >= documentChecklist.length;
  const category = record.data.studentCategory;
  if (formKey === "new-admission") {
    return record.saved ? "completed" : "pending";
  }
  if (formKey === "re-enrollment") {
    if (!isConfirmed) return "pending";
    return reEnrollmentComplete ? "completed" : "pending";
  }
  if (formKey === "teacher-primary") {
    return documentsComplete ? "completed" : "pending";
  }
  if (formKey === "teacher-early-childhood") {
    return documentsComplete ? "completed" : "pending";
  }
  if (formKey === "scholarship") {
    if (category !== "scholarship") return "notApplicable";
    return documentsComplete ? "completed" : "pending";
  }
  return "pending";
}

function formRowsFor(formKey, status = "pending") {
  return profileRecords()
    .map((record) => ({ record, status: formStatusForRecord(formKey, record) }))
    .filter(({ status: formStatus }) => {
      if (status === "sent") return formStatus !== "notApplicable";
      return formStatus === status;
    });
}

function renderFormsDashboard(current) {
  const dashboard = $("#forms-dashboard");
  if (!dashboard) return;
  dashboard.innerHTML = formsLibrary
    .map((form) => {
      const sent = formRowsFor(form.key, "sent").length;
      const completed = formRowsFor(form.key, "completed").length;
      const pending = formRowsFor(form.key, "pending").length;
      const isActive = form.key === selectedDashboardFormKey;
      return `
        <article class="form-status-card ${isActive ? "active" : ""}">
          <button class="form-card-title" type="button" data-form-key="${form.key}" data-form-status="${selectedFormStatus}">
            <strong>${form.title.split("|")[0].trim()}</strong>
            <span>${form.summary}</span>
          </button>
          <div class="form-status-actions">
            <button class="${isActive && selectedFormStatus === "sent" ? "active" : ""}" type="button" data-form-key="${form.key}" data-form-status="sent">
              <span>${t("formsHub.sent")}</span><strong>${sent}</strong>
            </button>
            <button class="${isActive && selectedFormStatus === "completed" ? "active" : ""}" type="button" data-form-key="${form.key}" data-form-status="completed">
              <span>${t("formsHub.completed")}</span><strong>${completed}</strong>
            </button>
            <button class="${isActive && selectedFormStatus === "pending" ? "active" : ""}" type="button" data-form-key="${form.key}" data-form-status="pending">
              <span>${t("formsHub.pending")}</span><strong>${pending}</strong>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderFormResponseList(current) {
  const dashboardForm = formsLibrary.find((form) => form.key === selectedDashboardFormKey) || current;
  const rows = formRowsFor(dashboardForm.key, selectedFormStatus);
  const title = $("#form-response-title");
  const help = $("#form-response-help");
  if (title) title.textContent = `${dashboardForm.title.split("|")[0].trim()} - ${t(`formsHub.${selectedFormStatus}`)}`;
  if (help) help.textContent = `${rows.length} ${t(`formsHub.${selectedFormStatus}`).toLowerCase()}`;
  $("#form-response-body").innerHTML = rows.length
    ? rows
        .map(({ record, status }) => `
          <tr>
            <td><strong>${record.data.studentName || t("status.noName")}</strong></td>
            <td>${record.data.grade || "-"}</td>
            <td>${record.data.guardianName || record.data.motherName || record.data.fatherName || "-"}</td>
            <td><span class="status-pill ${status}">${t(`formsHub.${status}`) || status}</span></td>
            <td>${record.data.email || "-"}</td>
            <td>
              <button type="button" data-open-student="${record.id}">${t("table.open")}</button>
              <button type="button" data-form-reminder="${record.id}">${t("formsHub.sendReminder")}</button>
            </td>
          </tr>
        `)
        .join("")
    : `<tr><td colspan="6">${t("formsHub.noResponses")}</td></tr>`;
}

function reminderMailto(records, form) {
  const emails = records.map(({ record }) => record.data.email).filter(Boolean);
  const subject = encodeURIComponent(t("formsHub.reminderSubject"));
  const body = encodeURIComponent(`Estimadas familias,\n\nLes recordamos completar el siguiente formulario pendiente:\n\n${form.title}\n\nMuchas gracias,\nAdmisiones`);
  return `mailto:?bcc=${encodeURIComponent(emails.join(","))}&subject=${subject}&body=${body}`;
}

function formPlainText(form) {
  const lines = [form.title, "", form.summary, ""];
  if (form.intro) lines.push(form.intro, "");
  form.sections.forEach((section) => {
    lines.push(section.title);
    section.fields.forEach((field) => {
      const suffix = field.required ? ` (${t("formsHub.required")})` : "";
      lines.push(`- ${field.label}${suffix}`);
      if (field.options?.length) lines.push(`  Options: ${field.options.join("; ")}`);
      if (field.type === "rating" || field.type === "ratingWithComments") lines.push(`  Options: ${teacherRatingOptions.join("; ")}`);
      if (field.type === "ratingWithComments") lines.push(`  ${t("formsHub.comments")}`);
    });
    lines.push("");
  });
  return lines.join("\n");
}

function downloadForm(form) {
  const blob = new Blob([formPlainText(form)], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${form.key}-form.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function formEmailLink(form) {
  const subject = encodeURIComponent(form.title.split("|")[0].trim());
  const body = encodeURIComponent(formPlainText(form));
  return `mailto:?subject=${subject}&body=${body}`;
}

function selectedFormContext() {
  const formKey = selectedDashboardFormKey || formsLibrary[0].key;
  const form = formsLibrary.find((item) => item.key === formKey) || formsLibrary[0];
  return { form, rows: formRowsFor(form.key, selectedFormStatus) };
}

function renderFormsLibrary() {
  const tabs = $("#form-subtabs");
  const preview = $("#form-preview");
  if (!tabs || !preview) return;
  const selectedKey = localStorage.getItem("cdeAdmissionsSelectedForm") || "dashboard";
  const current = formsLibrary.find((form) => form.key === selectedKey) || formsLibrary[0];
  const dashboardMode = selectedKey === "dashboard";
  renderFormsDashboard(current);
  renderFormResponseList(current);
  $("#forms-dashboard-panel")?.classList.toggle("hidden", !dashboardMode);
  preview.classList.toggle("hidden", dashboardMode);
  tabs.innerHTML = [
    `
      <button class="${dashboardMode ? "active" : ""}" type="button" role="tab" data-form-key="dashboard">
        ${t("formsHub.dashboard")}
      </button>
    `,
    ...formsLibrary
    .map(
      (form) => `
        <button class="${!dashboardMode && form.key === current.key ? "active" : ""}" type="button" role="tab" data-form-key="${form.key}">
          ${form.title.split("|")[0].trim()}
        </button>
      `,
    ),
  ].join("");
  if (dashboardMode) {
    preview.innerHTML = "";
    return;
  }
  preview.innerHTML = `
    <div class="form-preview-head">
      <div>
        <span>${formsLibrary.findIndex((form) => form.key === current.key) + 1} / ${formsLibrary.length}</span>
        <h3>${current.title}</h3>
        <p>${current.summary}</p>
      </div>
      <div class="form-preview-actions" aria-label="${t("formsHub.formActions")}">
        <button class="primary" type="button" data-form-action="send" data-form-key="${current.key}">${t("formsHub.sendForm")}</button>
        <button type="button" data-form-action="download" data-form-key="${current.key}">${t("formsHub.downloadForm")}</button>
        <button type="button" data-form-action="email" data-form-key="${current.key}">${t("formsHub.emailForm")}</button>
      </div>
    </div>
    ${current.intro ? `<div class="form-intro">${current.intro}</div>` : ""}
    <div class="form-library-sections">
      ${current.sections
        .map(
          (section, sectionIndex) => `
            <section class="form-library-section">
              <h4>${section.title}</h4>
              <div class="form-library-fields">
                ${section.fields.map((field, fieldIndex) => renderFormField(field, current.key, sectionIndex, fieldIndex)).join("")}
              </div>
            </section>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderAllViews() {
  renderFormsLibrary();
  renderInsTable();
  renderDocuments();
  renderGradeRoster();
  renderProfileBrowser();
  renderProfile();
  renderAdmissionsProcess();
  renderDashboard();
  syncSendView();
}

function updateLocationSelects(changedName) {
  const province = selectedCatalog("province", catalogs.provinces || []);
  const cantonItems = (catalogs.cantons || []).filter((item) => !province.description || item.province === province.description);
  if (changedName === "province") {
    $("#admissions-form").elements.canton.value = "";
    $("#admissions-form").elements.district.value = "";
  }
  fillSelect("canton", cantonItems);

  const cantonCode = formValue("canton");
  const canton = cantonItems.find((item) => item.code === cantonCode) || {};
  const districtItems = (catalogs.districts || []).filter((item) => {
    const provinceOk = !province.description || item.province === province.description;
    const cantonOk = !canton.description || item.canton === canton.description;
    return provinceOk && cantonOk;
  });
  if (changedName === "canton") $("#admissions-form").elements.district.value = "";
  fillSelect("district", districtItems);
}

function renderTranslations(lang) {
  activeLanguage = lang;
  localStorage.setItem("cdeAdmissionsLanguage", lang);
  if ($("#admissions-form")) initCatalogs();
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const text = t(node.dataset.i18n);
    if (text) node.textContent = text;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
  const activeButton = document.querySelector("nav button.active");
  $("#view-title").textContent = activeButton?.textContent || "";
  renderAllViews();
}

function confirmationEmail() {
  const student = formValue("studentName");
  const prefix = student ? `Formulario recibido para: ${student}\n\n` : "";
  return `${prefix}${confirmationTemplate}`;
}

function syncSendView() {
  const body = confirmationEmail();
  $("#confirmation-email").value = body;
  $("#confirm-template").value = confirmationTemplate;
  $("#invite-template").value = invitationTemplate;
  const email = formValue("email");
  const subject = encodeURIComponent("Confirmacion de reinscripcion - Casa de las Estrellas");
  const encodedBody = encodeURIComponent(body);
  $("#email-link").href = email ? `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${encodedBody}` : "#";
}

function saveState() {
  const data = formDataObject();
  localStorage.setItem("cdeAdmissionsDraft", JSON.stringify(data));
  if (selectedStudentId) saveCurrentStudentRecord();
}

function restoreState() {
  const raw = localStorage.getItem("cdeAdmissionsDraft");
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    Object.entries(data).forEach(([key, val]) => {
      const item = field(key);
      if (item) item.value = val;
    });
    currentPhotoName = data.childPhotoName || "";
    currentPhotoData = data.childPhotoData || "";
  } catch (error) {
    localStorage.removeItem("cdeAdmissionsDraft");
  }
}

function downloadInsCsv() {
  const record = currentRecord();
  const csv = [insHeaders, insHeaders.map((header) => record[header] || "")]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ins-${formValue("studentName").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "estudiante"}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function downloadTextFile(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadGradeListCsv() {
  const headers = [t("table.student"), t("table.grade"), t("table.status"), t("table.category"), t("table.matricula"), t("table.form"), t("table.guardian"), t("table.email"), t("table.notes")];
  const rows = getGradeRoster().map((item) => [
    item.name,
    item.grade,
    item.confirmed ? t("status.confirmed") : t("status.notConfirmed"),
    categoryLabel(studentCategory(item)),
    item.matricula,
    item.reEnrollment,
    item.guardian,
    item.email,
    item.notes,
  ]);
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  downloadTextFile("lista-por-grados-2026-27.csv", csv, "text/csv;charset=utf-8");
}

function selectedProfileDownloadText(record) {
  const pendingDocs = documentChecklist.filter((_, index) => {
    const status = documentStatusForProfile(record, index);
    return status !== "Completo" && status !== "No aplica";
  });
  const rows = [
    [t("profile.studentName"), record.data.studentName || ""],
    [t("profile.gradeLevel"), record.data.grade || ""],
    [t("table.status"), record.roster?.confirmed === false ? t("status.notConfirmed") : t("status.confirmed")],
    [t("profile.studentCategory"), categoryLabel(record.data.studentCategory)],
    [t("profile.dob"), record.data.birthDate || ""],
    [t("profile.countryOrigin"), record.data.countryOrigin || ""],
    [t("profile.primaryLanguage"), record.data.primaryLanguage || ""],
    [t("profile.allergies"), record.data.allergies || ""],
    [t("profile.primaryGuardian"), record.data.guardianName || ""],
    [t("field.email"), record.data.email || ""],
    [t("field.phone"), record.data.phone || ""],
    [t("profile.documentsPending"), pendingDocs.map((doc) => doc.name).join("; ") || t("profile.noPendingDocuments")],
    [t("table.notes"), record.roster?.notes || ""],
  ];
  return `${t("profile.detailTitle")}\n\n${rows.map(([label, value]) => `${label}: ${value || "-"}`).join("\n")}\n`;
}

function downloadSelectedProfile() {
  const record = selectedProfileRecord();
  if (!record) {
    $("#selected-profile-subtitle").textContent = t("profile.downloadNeedsSelection");
    return;
  }
  const filename = `${normalizeText(record.data.studentName || "perfil-estudiante").replace(/\s+/g, "-") || "perfil-estudiante"}.txt`;
  downloadTextFile(filename, selectedProfileDownloadText(record));
}

function downloadProfileByKey(profileKey) {
  selectedProfileKey = profileKey;
  localStorage.setItem("cdeAdmissionsSelectedProfile", selectedProfileKey);
  renderProfileBrowser();
  renderProfile();
  downloadSelectedProfile();
}

function initCatalogs() {
  fillSelect("idType", catalogs.identificationTypes || []);
  fillSelect("gender", catalogs.genders || []);
  fillSelect("nationality", catalogs.nationalities || []);
  fillSelect("countryOrigin", catalogs.nationalities || []);
  fillSelect("province", catalogs.provinces || []);
  fillSelect("phoneType", catalogs.phoneTypes || []);
  fillSelect("tariff", catalogs.tariffTypes || []);
  fillSelect("risk", catalogs.riskTypes || []);
  updateLocationSelects();

  const costaRica = (catalogs.nationalities || []).find((item) => item.description === "COSTA RICA");
  const celular = (catalogs.phoneTypes || []).find((item) => item.description === "Celular");
  if (costaRica && !formValue("nationality")) field("nationality").value = costaRica.code;
  if (costaRica && !formValue("countryOrigin")) field("countryOrigin").value = costaRica.code;
  if (celular && !formValue("phoneType")) field("phoneType").value = celular.code;
}

document.querySelectorAll("nav button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    button.classList.add("active");
    $(`#${button.dataset.view}-view`).classList.add("active");
    $("#view-title").textContent = button.textContent;
    renderAllViews();
  });
});

$("#language").addEventListener("change", (event) => renderTranslations(event.target.value));

$("#form-subtabs")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-form-key]");
  if (!button) return;
  localStorage.setItem("cdeAdmissionsSelectedForm", button.dataset.formKey);
  renderFormsLibrary();
});

$("#admissions-subtabs")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admission-process]");
  if (!button) return;
  selectedAdmissionsProcess = button.dataset.admissionProcess;
  selectedAdmissionsStep = "all";
  localStorage.setItem("cdeAdmissionsSelectedProcess", selectedAdmissionsProcess);
  localStorage.setItem("cdeAdmissionsSelectedStep", selectedAdmissionsStep);
  renderAdmissionsProcess();
});

$("#admissions-step-filter")?.addEventListener("change", (event) => {
  selectedAdmissionsStep = event.target.value;
  localStorage.setItem("cdeAdmissionsSelectedStep", selectedAdmissionsStep);
  renderAdmissionsProcess();
});

$("#admissions-search")?.addEventListener("input", renderAdmissionsProcess);

$("#admissions-stepper")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admission-step]");
  if (!button) return;
  selectedAdmissionsStep = selectedAdmissionsStep === button.dataset.admissionStep ? "all" : button.dataset.admissionStep;
  localStorage.setItem("cdeAdmissionsSelectedStep", selectedAdmissionsStep);
  renderAdmissionsProcess();
});

$("#admissions-body")?.addEventListener("change", (event) => {
  const stepSelect = event.target.closest("[data-admission-step-record]");
  const statusSelect = event.target.closest("[data-admission-status-record]");
  if (stepSelect) {
    saveAdmissionProgress(stepSelect.dataset.admissionStepRecord, { process: selectedAdmissionsProcess, step: stepSelect.value });
  }
  if (statusSelect) {
    saveAdmissionProgress(statusSelect.dataset.admissionStatusRecord, { process: selectedAdmissionsProcess, status: statusSelect.value });
  }
  renderAdmissionsProcess();
  renderDashboard();
});

$("#admissions-body")?.addEventListener("click", (event) => {
  const profileButton = event.target.closest("[data-admission-profile]");
  if (profileButton) {
    selectedProfileKey = profileButton.dataset.admissionProfile;
    localStorage.setItem("cdeAdmissionsSelectedProfile", selectedProfileKey);
    document.querySelector('[data-view="profile"]')?.click();
    return;
  }
  const emailButton = event.target.closest("[data-admission-email]");
  if (!emailButton) return;
  const record = profileRecords().find((item) => item.key === emailButton.dataset.admissionEmail);
  if (!record?.data.email) return;
  const progress = admissionProgressForRecord(record, selectedAdmissionsProcess);
  window.location.href = admissionMailto([record], selectedAdmissionsProcess, progress.step);
});

$("#admissions-mass-email")?.addEventListener("click", () => {
  const rows = admissionRecords()
    .map((record) => ({ record, progress: admissionProgressForRecord(record, selectedAdmissionsProcess) }))
    .filter(({ record, progress }) => record.data.email && (selectedAdmissionsStep === "all" || progress.step === selectedAdmissionsStep));
  if (!rows.length) return;
  const stepKey = selectedAdmissionsStep === "all" ? rows[0].progress.step : selectedAdmissionsStep;
  window.location.href = admissionMailto(rows.map(({ record }) => record), selectedAdmissionsProcess, stepKey);
});

$("#form-preview")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-form-action]");
  if (!button) return;
  const form = formsLibrary.find((item) => item.key === button.dataset.formKey);
  if (!form) return;
  if (button.dataset.formAction === "download") {
    downloadForm(form);
    return;
  }
  window.location.href = formEmailLink(form);
});

$("#forms-dashboard")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-form-key]");
  if (!button) return;
  selectedDashboardFormKey = button.dataset.formKey;
  localStorage.setItem("cdeAdmissionsDashboardForm", selectedDashboardFormKey);
  selectedFormStatus = button.dataset.formStatus || selectedFormStatus;
  localStorage.setItem("cdeAdmissionsSelectedFormStatus", selectedFormStatus);
  renderFormsLibrary();
});

$("#student-search").addEventListener("input", renderDashboard);
$("#student-filter").addEventListener("change", renderDashboard);
document.querySelector("#dashboard-view").addEventListener("click", (event) => {
  const jump = event.target.closest("[data-dashboard-jump]");
  if (jump) {
    document.querySelector(`[data-view="${jump.dataset.dashboardJump}"]`)?.click();
    return;
  }
  const filterButton = event.target.closest("[data-dashboard-filter]");
  if (!filterButton) return;
  const target = filterButton.dataset.dashboardFilter;
  if (target === "documents" || target === "ins" || target === "profile") {
    document.querySelector(`[data-view="${target}"]`)?.click();
    return;
  }
  const filter = $("#student-filter");
  if (filter) {
    filter.value = target;
    renderDashboard();
    document.querySelector(".dashboard-students-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
$("#profile-search").addEventListener("input", () => {
  renderProfileBrowser();
});
$("#profile-grade-filter").addEventListener("change", () => {
  renderProfileBrowser();
});
$("#profile-students-body").addEventListener("click", (event) => {
  const downloadButton = event.target.closest("[data-download-profile]");
  if (downloadButton) {
    downloadProfileByKey(downloadButton.dataset.downloadProfile);
    return;
  }
  const previewButton = event.target.closest("[data-select-profile]");
  if (!previewButton) return;
  selectedProfileKey = previewButton.dataset.selectProfile;
  localStorage.setItem("cdeAdmissionsSelectedProfile", selectedProfileKey);
  renderProfileBrowser();
  renderProfile();
});
$("#download-grade-list").addEventListener("click", downloadGradeListCsv);
$("#download-profile").addEventListener("click", downloadSelectedProfile);

$("#save-student").addEventListener("click", () => {
  const record = saveCurrentStudentRecord();
  if (!record) {
    $("#next-action").textContent = t("dashboard.addStudentName");
    return;
  }
  renderAllViews();
});

$("#students-body").addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-student]");
  if (!button) return;
  loadStudentRecord(button.dataset.openStudent);
});

$("#form-response-body")?.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-student]");
  if (openButton) {
    loadStudentRecord(openButton.dataset.openStudent);
    return;
  }
  const reminderButton = event.target.closest("[data-form-reminder]");
  if (!reminderButton) return;
  const record = profileRecords().find((item) => item.id === reminderButton.dataset.formReminder);
  const { form } = selectedFormContext();
  if (!record?.data.email) return;
  window.location.href = reminderMailto([{ record }], form);
});

$("#send-form-reminder")?.addEventListener("click", () => {
  const { form, rows } = selectedFormContext();
  const rowsWithEmail = rows.filter(({ record }) => record.data.email);
  if (!rowsWithEmail.length) return;
  window.location.href = reminderMailto(rowsWithEmail, form);
});

$("#grade-roster-file").addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    importGradeRosterCsv(String(reader.result || ""));
    renderAllViews();
  });
  reader.readAsText(file);
});

$("#admissions-form").addEventListener("input", (event) => {
  if (event.target.name === "birthDate") $("#admissions-form").elements.age.value = calculateAge(event.target.value);
  if (event.target.name === "childPhoto") {
    const file = event.target.files?.[0];
    currentPhotoName = file?.name || "";
    if (file) {
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        currentPhotoData = String(reader.result || "");
        saveState();
        renderAllViews();
      });
      reader.readAsDataURL(file);
      return;
    }
    currentPhotoData = "";
  }
  saveState();
  renderAllViews();
});

$("#admissions-form").addEventListener("change", (event) => {
  if (event.target.name === "province" || event.target.name === "canton") updateLocationSelects(event.target.name);
  saveState();
  renderAllViews();
});

$("#ins-settings").addEventListener("input", () => {
  saveState();
  renderAllViews();
});

$("#ins-settings").addEventListener("change", () => {
  saveState();
  renderAllViews();
});

$("#documents-body").addEventListener("change", (event) => {
  if (!event.target.matches("[data-doc-index]")) return;
  saveDocumentState(event.target.dataset.docIndex, event.target.value);
  if (selectedStudentId) saveCurrentStudentRecord();
  renderAllViews();
});

$("#admissions-form").addEventListener("submit", (event) => {
  event.preventDefault();
  $("#admissions-form").elements.age.value = calculateAge(formValue("birthDate"));
  saveState();
  saveCurrentStudentRecord();
  renderAllViews();
  $("#send-status").textContent = t("send.saved", { email: formValue("email") || t("send.family") });
  document.querySelector('[data-view="send"]').click();
});

$("#clear-form").addEventListener("click", () => {
  $("#admissions-form").reset();
  selectedStudentId = "";
  currentPhotoName = "";
  currentPhotoData = "";
  localStorage.removeItem("cdeAdmissionsSelectedStudent");
  field("startDate").value = "2026-01-01";
  field("endDate").value = "2027-01-01";
  field("tariff").value = "";
  field("risk").value = "";
  localStorage.removeItem("cdeAdmissionsDraft");
  initCatalogs();
  renderAllViews();
});

$("#download-ins").addEventListener("click", downloadInsCsv);

$("#copy-email").addEventListener("click", async () => {
  await navigator.clipboard.writeText($("#confirmation-email").value);
  $("#copy-email").textContent = t("status.copied");
  setTimeout(() => renderTranslations($("#language").value), 1200);
});

initCatalogs();
restoreState();
updateLocationSelects();
$("#admissions-form").elements.age.value = calculateAge(formValue("birthDate"));
$("#language").value = activeLanguage;
renderTranslations(activeLanguage);
