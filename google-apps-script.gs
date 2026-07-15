const MASTER_TABS = [
  'students_master',
  'families',
  'guardians',
  'inquiries',
  'admissions_pipeline',
  'reenrollment_pipeline',
  'scholarship_pipeline',
  'forms_submissions',
  'documents',
  'payments',
  'teacher_reviews',
  'scholarship_reviews',
  'calendar_events',
  'emails_log',
  'ins_data',
  'drive_folders',
  'access_tokens',
  'settings_documents',
  'settings_email_templates',
  'settings_grades',
  'settings_users_departments',
  'audit_log'
];

function doGet() {
  return json({ ok: true, service: 'CDE Admissions 2026-2027 API' });
}

function doPost(e) {
  try {
    const payload = JSON.parse((e.postData && e.postData.contents) || '{}');
    const action = payload.action || 'saveFormSubmission';
    if (action === 'validateToken') return json(validateToken(payload.token, payload.form_type));
    if (action === 'createAccessToken') return json(createAccessToken(payload.form_type, payload.student_id, payload.family_id, payload.email, payload.expires_at));
    if (action === 'lookupStudent') return json(lookupStudent(payload.codigo_unico_nuevo || payload.studentId, payload.birth_year || payload.verificationBirthYear));
    if (action === 'saveFormSubmission') return json(saveFormSubmission(payload.form_type, payload.data || {}, payload.files || []));
    if (action === 'syncDashboardData') return json(syncDashboardData());
    if (action === 'createGoogleCalendarEvent') return json(createGoogleCalendarEvent(payload.event_type, payload.student_id, payload.attendees, payload.date_time, payload.details));
    if (action === 'sendEmailTemplate') return json(sendEmailTemplate(payload.template_id, payload.student_id, payload.extra_data || {}));
    if (action === 'sendFormLink') return json(sendFormLink(payload.student_id, payload.form_type, payload.email, payload.public_base_url));
    if (action === 'sendFormReminder') return json(sendFormReminder(payload.student_id, payload.form_type, payload.email, payload.public_base_url));
    if (action === 'updatePaymentStatus') return json(updatePaymentStatus(payload.student_id, payload.payment_type, payload.status, payload));
    return json({ ok: false, error: 'Unknown action: ' + action });
  } catch (error) {
    writeAuditLog('error', 'system', '', String(error && error.stack ? error.stack : error));
    return json({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

function validateToken(token, formType) {
  if (!token) return { ok: false, reason: 'missing_token' };
  const ss = getMaster();
  ensureMasterTabs(ss);
  const sheet = ss.getSheetByName('access_tokens');
  const rows = getObjects(sheet);
  const now = new Date();
  const found = rows.find(row => String(row.token).trim() === String(token).trim() && String(row.form_type) === String(formType));
  if (!found) return { ok: false, reason: 'not_found' };
  if (String(found.status || 'active') !== 'active') return { ok: false, reason: 'inactive' };
  if (found.expires_at && new Date(found.expires_at) < now) return { ok: false, reason: 'expired' };
  if (String(found.used || '').toLowerCase() === 'yes' && !['documents', 'legal'].includes(formType)) return { ok: false, reason: 'used' };
  return { ok: true, data: found };
}

function createAccessToken(formType, studentId, familyId, email, expiresAt) {
  const token = Utilities.getUuid().slice(0, 8).toUpperCase();
  appendObject(getMaster().getSheetByName('access_tokens'), baseMeta({
    token,
    form_type: formType,
    student_id: studentId || '',
    family_id: familyId || '',
    email: email || '',
    expires_at: expiresAt || addDays(new Date(), 30),
    status: 'active',
    used: 'no'
  }, 'admin', studentId, formType));
  return { ok: true, token, url: 'forms.html?form=' + encodeURIComponent(formType) + '&token=' + encodeURIComponent(token) };
}

function lookupStudent(codigoUnicoNuevo, birthYear) {
  const studentId = String(codigoUnicoNuevo || '').trim().toUpperCase();
  if (!studentId || !birthYear) return { ok: false, reason: 'missing_data' };
  const ss = getMaster();
  ensureMasterTabs(ss);
  const students = getObjects(ss.getSheetByName('students_master'));
  const found = students.find(row => String(row.student_id || row.codigo_unico_nuevo || '').trim().toUpperCase() === studentId && String(row.birth_year || '').trim() === String(birthYear).trim());
  if (!found) return { ok: false, reason: 'not_found' };
  const docs = getMissingDocuments(studentId, found.process_type || 'reenrollment');
  return { ok: true, data: Object.assign({}, found, { existingDocumentDetails: docs.details, existingDocumentFields: docs.received }) };
}

function saveFormSubmission(formType, data, files) {
  const ss = getMaster();
  ensureMasterTabs(ss);
  const studentId = data.student_id || data.codigo_unico_nuevo || createTrackingCode(formType);
  const familyId = data.family_id || makeFamilyId(data);
  const dashboardKey = studentId ? studentId + '_' + (data.school_year || currentSchoolYear()) : '';
  const meta = baseMeta(Object.assign({}, data, { form_type: formType, student_id: studentId, family_id: familyId, dashboard_key: dashboardKey }), 'public', studentId, formType);
  appendObject(ss.getSheetByName('forms_submissions'), meta);

  if (formType === 'inquiry') appendObject(ss.getSheetByName('inquiries'), Object.assign({}, meta, { current_status: 'New Inquiry' }));
  if (studentId) {
    createStudentRecord(meta);
    saveGuardianData(studentId, [meta]);
    saveFamilyData(familyId, meta);
    saveDocuments(studentId, files || []);
    updatePipelineStage(studentId, pipelineFor(formType), statusFor(formType));
    generatePDF(studentId, formType, meta);
  }
  if (formType === 'teacher-primary' || formType === 'teacher-early') saveTeacherReview(studentId, meta);
  if (formType === 'scholarship') saveScholarshipReview(studentId, meta);
  sendEmailTemplate(formType + '_received', studentId, meta);
  writeAuditLog('saveFormSubmission', 'public', studentId, formType);
  return { ok: true, student_id: studentId, dashboard_key: dashboardKey };
}

function createStudentRecord(data) {
  const ss = getMaster();
  const studentId = data.student_id || data.codigo_unico_nuevo;
  if (!studentId) return { ok: false, reason: 'missing_student_id' };
  const record = baseMeta(Object.assign({}, data, {
    student_id: studentId,
    codigo_unico_nuevo: studentId,
    birth_year: data.birth_year || yearFromDate(data.birth_date),
    student_name: data.student_name || data.student_names || [data.first_name, data.last_name_1, data.last_name_2].filter(Boolean).join(' '),
    current_status: data.current_status || statusFor(data.form_type || 'application')
  }), 'system', studentId, data.form_type || 'manual');
  upsertObject(ss.getSheetByName('students_master'), record, 'student_id');
  createOrGetStudentDriveFolder(studentId);
  return { ok: true };
}

function updateStudentProfile(studentId, data) {
  upsertObject(getMaster().getSheetByName('students_master'), baseMeta(Object.assign({}, data, { student_id: studentId }), 'admin', studentId, 'admin'), 'student_id');
  writeAuditLog('updateStudentProfile', 'admin', studentId, '');
  return { ok: true };
}

function saveGuardianData(studentId, guardians) {
  const sheet = getMaster().getSheetByName('guardians');
  (guardians || []).forEach(item => appendObject(sheet, baseMeta(Object.assign({}, item, { student_id: studentId }), 'system', studentId, 'guardian')));
  return { ok: true };
}

function saveFamilyData(familyId, data) {
  upsertObject(getMaster().getSheetByName('families'), baseMeta(Object.assign({}, data, { family_id: familyId }), 'system', data.student_id, 'family'), 'family_id');
  return { ok: true };
}

function saveDocuments(studentId, files) {
  const folder = createOrGetStudentDriveFolder(studentId).folder;
  const sheet = getMaster().getSheetByName('documents');
  (files || []).forEach(file => {
    const blob = Utilities.newBlob(Utilities.base64Decode(file.base64 || ''), file.mimeType || 'application/octet-stream', file.name || 'document');
    const saved = folder.createFile(blob);
    appendObject(sheet, baseMeta({ student_id: studentId, field: file.field, file_name: saved.getName(), file_url: saved.getUrl(), document_status: 'Received' }, 'system', studentId, 'documents'));
  });
  return { ok: true };
}

function getMissingDocuments(studentId, processType) {
  const ss = getMaster();
  const required = getObjects(ss.getSheetByName('settings_documents')).filter(row => !processType || String(row.process_type || '') === String(processType));
  const docs = getObjects(ss.getSheetByName('documents')).filter(row => String(row.student_id) === String(studentId));
  const received = docs.filter(row => ['Received', 'Approved'].includes(String(row.document_status))).map(row => row.field || row.document_type);
  const missing = required.map(row => row.document_type).filter(name => received.indexOf(name) < 0);
  return { ok: true, missing, received, details: docs };
}

function createOrGetStudentDriveFolder(studentId) {
  const props = PropertiesService.getScriptProperties();
  const rootId = props.getProperty('DRIVE_ROOT_FOLDER_ID');
  if (!rootId) throw new Error('Missing DRIVE_ROOT_FOLDER_ID');
  const ss = getMaster();
  const sheet = ss.getSheetByName('drive_folders');
  const existing = getObjects(sheet).find(row => String(row.student_id) === String(studentId));
  if (existing && existing.folder_id) {
    try { return { ok: true, folder: DriveApp.getFolderById(existing.folder_id), folder_url: existing.folder_url }; } catch (ignored) {}
  }
  const folder = DriveApp.getFolderById(rootId).createFolder(studentId);
  appendObject(sheet, baseMeta({ student_id: studentId, folder_id: folder.getId(), folder_url: folder.getUrl(), current_status: 'Drive Created' }, 'system', studentId, 'drive'));
  return { ok: true, folder, folder_url: folder.getUrl() };
}

function generatePDF(studentId, formType, data) {
  const folder = createOrGetStudentDriveFolder(studentId).folder;
  const doc = DocumentApp.create(formType + ' - ' + studentId);
  const body = doc.getBody();
  body.appendParagraph('Casa de las Estrellas').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph('Formulario: ' + formType);
  Object.keys(data || {}).forEach(key => body.appendParagraph(key + ': ' + data[key]));
  doc.saveAndClose();
  const file = DriveApp.getFileById(doc.getId());
  const pdf = folder.createFile(file.getAs(MimeType.PDF).setName(formType + ' - ' + studentId + '.pdf'));
  file.setTrashed(true);
  appendObject(getMaster().getSheetByName('documents'), baseMeta({ student_id: studentId, field: formType + '_pdf', file_name: pdf.getName(), file_url: pdf.getUrl(), document_status: 'Received' }, 'system', studentId, formType));
  return { ok: true, url: pdf.getUrl() };
}

function sendEmailTemplate(templateId, studentId, extraData) {
  const ss = getMaster();
  const templates = getObjects(ss.getSheetByName('settings_email_templates'));
  const template = templates.find(row => String(row.template_id) === String(templateId)) || {};
  const to = extraData.guardian_email || extraData.email || extraData.tutor1_email || PropertiesService.getScriptProperties().getProperty('ADMISSIONS_EMAIL') || Session.getActiveUser().getEmail();
  const subject = fillTemplate(template.subject || 'Casa de las Estrellas - ' + templateId, extraData);
  const body = fillTemplate(template.body || 'Hemos recibido la información enviada.', extraData);
  MailApp.sendEmail(to, subject, body);
  appendObject(ss.getSheetByName('emails_log'), baseMeta({ student_id: studentId, template_id: templateId, email_to: to, subject: subject, current_status: 'Sent' }, 'system', studentId, 'email'));
  return { ok: true };
}

function updatePipelineStage(studentId, pipelineType, stage) {
  const sheetName = pipelineType + '_pipeline';
  const sheet = getMaster().getSheetByName(sheetName);
  if (!sheet) return { ok: false, error: 'Missing sheet ' + sheetName };
  upsertObject(sheet, baseMeta({ student_id: studentId, pipeline_type: pipelineType, current_status: stage }, 'system', studentId, pipelineType), 'student_id');
  return { ok: true };
}

function updatePaymentStatus(studentId, paymentType, status, data) {
  appendObject(getMaster().getSheetByName('payments'), baseMeta(Object.assign({}, data, { student_id: studentId, payment_type: paymentType, current_status: status }), 'finance', studentId, 'payment'));
  writeAuditLog('updatePaymentStatus', 'finance', studentId, status);
  return { ok: true };
}

function updateScholarshipStatus(studentId, status) {
  return updatePipelineStage(studentId, 'scholarship', status);
}

function saveTeacherReview(studentId, data) {
  appendObject(getMaster().getSheetByName('teacher_reviews'), baseMeta(data, 'teacher', studentId, data.form_type || 'teacher'));
  updatePipelineStage(studentId, 'admissions', 'Teacher Form Received');
  return { ok: true };
}

function saveScholarshipReview(studentId, data) {
  appendObject(getMaster().getSheetByName('scholarship_reviews'), baseMeta(data, 'public', studentId, 'scholarship'));
  updateScholarshipStatus(studentId, 'Scholarship Application Submitted');
  return { ok: true };
}

function sendFormLink(studentId, formType, email, publicBaseUrl) {
  if (!studentId || !formType) return { ok: false, error: 'Missing student_id or form_type' };
  const ss = getMaster();
  ensureMasterTabs(ss);
  const student = findStudent(studentId);
  const to = email || student.guardian_email || student.email || student.mother_email || student.father_email || PropertiesService.getScriptProperties().getProperty('ADMISSIONS_EMAIL') || Session.getActiveUser().getEmail();
  const tokenResult = createAccessToken(formType, studentId, student.family_id || '', to, addDays(new Date(), 30));
  const url = absoluteFormUrl(tokenResult.url, publicBaseUrl);
  const formLabel = formTypeLabel(formType);
  const subject = 'Casa de las Estrellas - ' + formLabel;
  const body = 'Hola,\n\nPor favor complete el siguiente formulario de Casa de las Estrellas:\n\n' + url + '\n\nCódigo de seguimiento: ' + studentId + '\n\nGracias.';
  MailApp.sendEmail(to, subject, body);
  const update = baseMeta({
    student_id: studentId,
    last_form_link_sent: formLabel,
    last_form_link_sent_type: formType,
    last_form_link_sent_at: new Date(),
    last_form_link_url: url,
    current_status: formType === 'reenrollment' ? 'Re-enrollment Sent' : 'Form Link Sent',
    next_action: 'Esperar formulario'
  }, 'admin', studentId, 'follow_up');
  upsertObject(ss.getSheetByName('students_master'), update, 'student_id');
  appendObject(ss.getSheetByName('emails_log'), baseMeta({ student_id: studentId, template_id: 'send_form_link', form_type: formType, email_to: to, subject: subject, body: body, current_status: 'Sent' }, 'admin', studentId, 'email'));
  writeAuditLog('sendFormLink', 'admin', studentId, formType + '|' + to);
  return { ok: true, url: url, email_to: to };
}

function sendFormReminder(studentId, formType, email, publicBaseUrl) {
  if (!studentId || !formType) return { ok: false, error: 'Missing student_id or form_type' };
  const ss = getMaster();
  ensureMasterTabs(ss);
  const student = findStudent(studentId);
  const to = email || student.guardian_email || student.email || student.mother_email || student.father_email || PropertiesService.getScriptProperties().getProperty('ADMISSIONS_EMAIL') || Session.getActiveUser().getEmail();
  let url = student.last_form_link_url || '';
  if (!url || String(student.last_form_link_sent_type || '') !== String(formType)) {
    const tokenResult = createAccessToken(formType, studentId, student.family_id || '', to, addDays(new Date(), 30));
    url = absoluteFormUrl(tokenResult.url, publicBaseUrl);
  }
  const formLabel = formTypeLabel(formType);
  const subject = 'Recordatorio Casa de las Estrellas - ' + formLabel;
  const body = 'Hola,\n\nEste es un recordatorio para completar el formulario pendiente:\n\n' + url + '\n\nCódigo de seguimiento: ' + studentId + '\n\nGracias.';
  MailApp.sendEmail(to, subject, body);
  upsertObject(ss.getSheetByName('students_master'), baseMeta({ student_id: studentId, last_reminder_sent_at: new Date(), last_form_link_url: url, next_action: 'Recordatorio enviado' }, 'admin', studentId, 'follow_up'), 'student_id');
  appendObject(ss.getSheetByName('emails_log'), baseMeta({ student_id: studentId, template_id: 'send_form_reminder', form_type: formType, email_to: to, subject: subject, body: body, current_status: 'Sent' }, 'admin', studentId, 'email'));
  writeAuditLog('sendFormReminder', 'admin', studentId, formType + '|' + to);
  return { ok: true, url: url, email_to: to };
}

function createGoogleCalendarEvent(eventType, studentId, attendees, dateTime, details) {
  const calendarId = PropertiesService.getScriptProperties().getProperty('CALENDAR_ID') || 'primary';
  const start = new Date(dateTime);
  const end = new Date(start.getTime() + 45 * 60 * 1000);
  const event = CalendarApp.getCalendarById(calendarId).createEvent(eventType + ' - ' + studentId, start, end, {
    description: details || '',
    guests: (attendees || []).join(','),
    sendInvites: true
  });
  appendObject(getMaster().getSheetByName('calendar_events'), baseMeta({ student_id: studentId, event_type: eventType, event_url: event.getHtmlLink(), current_status: 'Meeting Scheduled' }, 'admin', studentId, 'calendar'));
  return { ok: true, event_url: event.getHtmlLink() };
}

function syncDashboardData() {
  const ss = getMaster();
  ensureMasterTabs(ss);
  return { ok: true, records: getObjects(ss.getSheetByName('students_master')) };
}

function writeAuditLog(action, user, studentId, details) {
  try {
    appendObject(getMaster().getSheetByName('audit_log'), { created_at: new Date(), action, user, student_id: studentId, details });
  } catch (ignored) {}
}

function getMaster() {
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('Missing SPREADSHEET_ID');
  const ss = SpreadsheetApp.openById(id);
  ensureMasterTabs(ss);
  return ss;
}

function ensureMasterTabs(ss) {
  MASTER_TABS.forEach(name => { if (!ss.getSheetByName(name)) ss.insertSheet(name); });
}

function appendObject(sheet, obj) {
  const headers = ensureHeaders(sheet, Object.keys(obj));
  sheet.appendRow(headers.map(header => obj[header] === undefined ? '' : obj[header]));
}

function upsertObject(sheet, obj, key) {
  const headers = ensureHeaders(sheet, Object.keys(obj));
  const keyIndex = headers.indexOf(key);
  const values = sheet.getDataRange().getValues();
  for (let r = 1; r < values.length; r++) {
    if (String(values[r][keyIndex]) === String(obj[key])) {
      sheet.getRange(r + 1, 1, 1, headers.length).setValues([headers.map(header => obj[header] === undefined ? values[r][headers.indexOf(header)] || '' : obj[header])]);
      return;
    }
  }
  appendObject(sheet, obj);
}

function ensureHeaders(sheet, keys) {
  const existing = sheet.getLastRow() ? sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0].filter(String) : [];
  const headers = existing.slice();
  keys.forEach(key => { if (headers.indexOf(key) < 0) headers.push(key); });
  if (headers.length) sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  return headers;
}

function getObjects(sheet) {
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(String);
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((header, i) => obj[header] = row[i]);
    return obj;
  });
}

function baseMeta(obj, user, studentId, sourceForm) {
  const now = new Date();
  return Object.assign({
    created_at: now,
    updated_at: now,
    created_by: user || '',
    updated_by: user || '',
    source_form: sourceForm || '',
    student_id: studentId || obj.student_id || '',
    family_id: obj.family_id || '',
    dashboard_key: obj.dashboard_key || (studentId ? studentId + '_' + currentSchoolYear() : ''),
    school_year: obj.school_year || currentSchoolYear(),
    current_status: obj.current_status || ''
  }, obj);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function currentSchoolYear() {
  return '2026-2027';
}

function addDays(date, days) {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000);
}

function yearFromDate(value) {
  const match = String(value || '').match(/\d{4}/);
  return match ? match[0] : '';
}

function makeFamilyId(data) {
  return Utilities.base64EncodeWebSafe(String(data.guardian_email || data.email || Utilities.getUuid())).slice(0, 12);
}

function createTrackingCode(formType) {
  const prefix = formType === 'inquiry' ? 'INT' : 'APP';
  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyMMddHHmmss');
  return prefix + stamp;
}

function findStudent(studentId) {
  const ss = getMaster();
  const rows = getObjects(ss.getSheetByName('students_master'));
  return rows.find(row => String(row.student_id || row.codigo_unico_nuevo || '').trim() === String(studentId).trim()) || { student_id: studentId };
}

function absoluteFormUrl(relativeUrl, publicBaseUrl) {
  const base = String(publicBaseUrl || PropertiesService.getScriptProperties().getProperty('PUBLIC_BASE_URL') || '').trim();
  if (!base) return relativeUrl;
  return base.replace(/\/?$/, '/') + String(relativeUrl || '').replace(/^\//, '');
}

function formTypeLabel(formType) {
  const labels = {
    inquiry: 'Consulta inicial',
    application: 'Formulario de admisión / matrícula',
    reenrollment: 'Reinscripción / actualización',
    scholarship: 'Solicitud de beca',
    'teacher-primary': 'Teacher Form - Primary',
    'teacher-early': 'Teacher Form - Early Childhood',
    legal: 'Documentos legales',
    documents: 'Carga de documentos'
  };
  return labels[formType] || formType;
}

function pipelineFor(formType) {
  if (formType === 'reenrollment') return 'reenrollment';
  if (formType === 'scholarship') return 'scholarship';
  return 'admissions';
}

function statusFor(formType) {
  const map = {
    inquiry: 'New Inquiry',
    application: 'Application Submitted',
    reenrollment: 'Submitted',
    scholarship: 'Scholarship Application Submitted',
    'teacher-primary': 'Teacher Form Received',
    'teacher-early': 'Teacher Form Received',
    legal: 'Legal Forms Submitted',
    documents: 'Documents Uploaded'
  };
  return map[formType] || 'Submitted';
}

function fillTemplate(text, data) {
  return String(text || '').replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] || '');
}
