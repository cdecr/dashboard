(function () {
  const cfg = window.CDE_CONFIG;
  const catalogs = window.CDE_CATALOGS;
  let lang = cfg.defaultLanguage || "es";
  let currentStep = 0;
  let activeForm;
  let tokenData = {};

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const tr = (key) => (window.CDE_I18N[lang] && window.CDE_I18N[lang][key]) || key;
  const textMap = {
    "Código de seguimiento": "Tracking code",
    "Se asigna automáticamente desde el primer contacto con Casa de las Estrellas.": "Assigned automatically from the first contact with Casa de las Estrellas.",
    "Código nuevo": "New code",
    "Año de nacimiento": "Birth year",
    "Nombre": "First name",
    "Primer apellido": "First last name",
    "Segundo apellido": "Second last name",
    "Fecha de nacimiento": "Date of birth",
    "Edad calculada": "Calculated age",
    "Género": "Gender",
    "Grado / clase": "Grade / class",
    "Nacionalidad": "Nationality",
    "Tipo de identificación": "Identification type",
    "Número de identificación": "Identification number",
    "Idioma principal": "Primary language",
    "Otros idiomas hablados": "Other spoken languages",
    "Alergias": "Allergies",
    "Restricción alimentaria": "Dietary restriction",
    "Si es vegetariano/a, ¿consume huevo?": "If vegetarian, does the student eat eggs?",
    "Observaciones médicas": "Medical notes",
    "Vacunas o comentarios": "Vaccines or comments",
    "Doctor / pediatra": "Doctor / pediatrician",
    "Teléfono del doctor": "Doctor phone",
    "Nombre del tutor": "Guardian name",
    "Relación con estudiante": "Relationship to student",
    "¿Vive con el estudiante?": "Lives with the student?",
    "ID o pasaporte": "ID or passport",
    "Idioma preferido": "Preferred language",
    "Correo": "Email",
    "Código país": "Country code",
    "Teléfono": "Phone",
    "Situación familiar": "Family situation",
    "Personas que viven con el estudiante": "People living with the student",
    "Hermanos: nombre, edad y relación": "Siblings: name, age and relationship",
    "Contacto de emergencia 1": "Emergency contact 1",
    "Teléfono emergencia 1": "Emergency phone 1",
    "Contacto de emergencia 2": "Emergency contact 2",
    "Teléfono emergencia 2": "Emergency phone 2",
    "Consulta inicial": "Initial inquiry",
    "Nombre del estudiante o estudiantes": "Student name(s)",
    "Grado solicitado": "Requested grade",
    "Nombre de madre/padre/tutor": "Parent/guardian name",
    "Interés familiar": "Family interest",
    "Fecha en que desean iniciar": "Desired start date",
    "¿Qué les inspira a matricular en CDE?": "What inspires you to enroll at CDE?",
    "¿Viven localmente o se mudarán a Nosara?": "Do you live locally or will you move to Nosara?",
    "Programa educativo actual": "Current educational program",
    "¿Ya tienen hijos en CDE?": "Do you already have children at CDE?",
    "Idioma hablado en casa": "Language spoken at home",
    "Segundo idioma": "Second language",
    "Interés en plan anual o plan de pagos": "Interest in annual plan or payment plan",
    "Perfil del estudiante": "Student profile",
    "Año lectivo": "School year",
    "Estado interno del estudiante": "Internal student status",
    "Dirección": "Address",
    "Foto del estudiante": "Student photo",
    "Último reporte escolar": "Last school report",
    "Madre / tutora legal": "Mother / legal guardian",
    "Padre / tutor legal": "Father / legal guardian",
    "Salud, dieta y emergencia": "Health, diet and emergency",
    "Proceso educativo": "Educational process",
    "Centro educativo actual": "Current school",
    "Mi hijo/a está actualmente en un programa educativo con docente, tutor o guía educativo.": "My child is currently enrolled in an educational program with a teacher, tutor or educational guide.",
    "Tipo de Teacher Form requerido": "Required Teacher Form type",
    "Autorizaciones y firma": "Authorizations and signature",
    "Autorizo a Casa de las Estrellas a fotografiar, grabar y utilizar la imagen, voz, nombre y trabajos escolares del estudiante para fines institucionales, educativos, pedagógicos, documentales y de comunicación, incluyendo expedientes internos, comunicaciones a familias, materiales impresos, sitio web, redes sociales y canales oficiales de la escuela. Esta autorización puede ser revocada por escrito.": "I authorize Casa de las Estrellas to photograph, record, and use the student's image, voice, name, and schoolwork for institutional, educational, pedagogical, documentary, and communication purposes, including internal records, family communications, printed materials, website, social media, and official school channels. This authorization may be revoked in writing.",
    "Nombre completo de la persona que completa el formulario": "Full name of the person completing the form",
    "Firma digital": "Digital signature",
    "Documentos adjuntos": "Attached documents",
    "Certificado de nacimiento / identificación": "Birth certificate / identification",
    "Carné o declaración de vacunas": "Vaccination card or affidavit",
    "Documentos adicionales": "Additional documents",
    "Validación": "Validation",
    "Confirmación": "Confirmation",
    "Confirmación de reinscripción": "Re-enrollment confirmation",
    "Motivo si no regresa": "Reason if not returning",
    "Datos del estudiante": "Student information",
    "Tutores": "Guardians",
    "Salud, dieta, vacunas y emergencia": "Health, diet, vaccines and emergency",
    "Documentos y firma": "Documents and signature",
    "Documentos faltantes": "Missing documents",
    "Familia y estudiante": "Family and student",
    "Tipo de solicitud": "Application type",
    "Familia": "Family",
    "Información financiera": "Financial information",
    "Ingresos mensuales del hogar": "Monthly household income",
    "Gastos mensuales del hogar": "Monthly household expenses",
    "Porcentaje o monto solicitado": "Requested percentage or amount",
    "Razón de solicitud": "Application reason",
    "Documentos financieros": "Financial documents",
    "Confirmo que la información es verdadera": "I confirm the information is true",
    "Estudiante y docente": "Student and teacher",
    "Nombre completo del estudiante": "Student full name",
    "Código del estudiante si está disponible": "Student code if available",
    "Grado actual": "Current grade",
    "Nombre del docente": "Teacher name",
    "Correo del docente": "Teacher email",
    "Relación educativa con el estudiante": "Educational relationship with the student",
    "Observaciones confidenciales": "Confidential observations",
    "Confirmo que este formulario no fue completado por padres": "I confirm this form was not completed by parents",
    "Buscar estudiante": "Find student",
    "Documentos": "Documents",
    "Documentos requeridos, recibidos, faltantes o rechazados": "Required, received, missing or rejected documents",
    "Subir documentos faltantes o corregidos": "Upload missing or corrected documents",
    "Seleccione": "Select",
    "Borrar firma": "Clear signature",
    "Sí autorizo": "I authorize",
    "No autorizo": "I do not authorize",
    "Activo": "Active",
    "Inactivo": "Inactive",
    "Femenino": "Female",
    "Masculino": "Male",
    "No especificado": "Not specified",
    "Madre": "Mother",
    "Padre": "Father",
    "Tutor legal": "Legal guardian",
    "Encargado": "Guardian",
    "Otro": "Other",
    "Otra": "Other",
    "Sin restricciones": "No restrictions",
    "Vegetariana": "Vegetarian",
    "Vegana": "Vegan",
    "Sin lácteos": "Dairy-free",
    "Sin gluten": "Gluten-free",
    "Plan anual": "Annual plan",
    "Plan de pagos": "Payment plan",
    "Deseo más información": "I would like more information",
    "Vivimos localmente": "We live locally",
    "Nos mudaremos a Nosara": "We will move to Nosara",
    "Estamos explorando": "We are exploring",
    "Estudiante nuevo": "New student",
    "Estudiante actual": "Current student",
    "Hogar monoparental o biparental": "Single-parent or two-parent household",
    "Monoparental": "Single-parent",
    "Biparental": "Two-parent",
    "Sí, confirma reinscripción": "Yes, confirms re-enrollment",
    "No regresará": "Will not return"
    ,"Inquiry Form": "Inquiry Form",
    "Enrollment / New Student Application Form": "Enrollment / New Student Application Form",
    "Re-Enrollment / Student Update Form": "Re-Enrollment / Student Update Form",
    "Scholarship Application Form": "Scholarship Application Form",
    "Legal Forms & Contracts Form": "Legal Forms & Contracts Form",
    "Document Upload Portal": "Document Upload Portal"
  };
  const translateText = (value) => textMap[value] || value;
  const tx = (value) => lang === "en" ? translateText(value) : value;
  const label = (value) => {
    if (typeof value !== "object") return tx(value);
    if (lang === "en" && value.en === value.es) return tx(value.en || value.value);
    return value[lang] || value.es || value.en || value.value;
  };
  const qp = new URLSearchParams(location.search);

  const option = (value, es = value, en = value) => ({ value, es, en });
  const opts = (items) => items.map((value) => option(value));
  const trackingCodeField = field("student_id", "Código de seguimiento", "text", { readonly: true, hint: "Se asigna automáticamente desde el primer contacto con Casa de las Estrellas." });

  const common = {
    studentIdentity: [
      field("student_id", "Código nuevo", "text", { hint: "Ejemplo: NN20S21" }),
      field("birth_year", "Año de nacimiento", "select", { options: years(2008, 2026) }),
      field("first_name", "Nombre", "text", { required: true }),
      field("last_name_1", "Primer apellido", "text", { required: true }),
      field("last_name_2", "Segundo apellido", "text"),
      field("birth_date", "Fecha de nacimiento", "date", { required: true }),
      field("calculated_age", "Edad calculada", "text", { readonly: true }),
      field("gender", "Género", "select", { options: opts(["Femenino", "Masculino", "No especificado"]) }),
      field("grade", "Grado / clase", "select", { required: true, options: opts(catalogs.grades) }),
      field("nationality", "Nacionalidad", "search", { options: opts(catalogs.countries) }),
      field("id_type", "Tipo de identificación", "select", { options: opts(catalogs.idTypes) }),
      field("id_number", "Número de identificación", "text", { numeric: true })
    ],
    health: [
      field("primary_language", "Idioma principal", "search", { options: opts(catalogs.languages) }),
      field("other_languages", "Otros idiomas hablados", "search", { options: opts(catalogs.languages) }),
      field("allergies", "Alergias", "textarea"),
      field("diet_type", "Restricción alimentaria", "select", { options: opts(catalogs.dietTypes) }),
      field("eats_eggs", "Si es vegetariano/a, ¿consume huevo?", "radio", { options: catalogs.yesNoNa }),
      field("medical_notes", "Observaciones médicas", "textarea"),
      field("vaccines_status", "Vacunas o comentarios", "textarea", { required: true }),
      field("doctor_name", "Doctor / pediatra", "text"),
      field("doctor_phone", "Teléfono del doctor", "tel")
    ],
    guardian: [
      field("guardian_name", "Nombre del tutor", "text", { required: true }),
      field("guardian_relation", "Relación con estudiante", "select", { options: opts(["Madre", "Padre", "Tutor legal", "Encargado", "Otro"]) }),
      field("guardian_lives_with_student", "¿Vive con el estudiante?", "radio", { options: catalogs.yesNo }),
      field("guardian_nationality", "Nacionalidad", "search", { options: opts(catalogs.countries) }),
      field("guardian_id", "ID o pasaporte", "text"),
      field("guardian_language", "Idioma preferido", "search", { options: opts(catalogs.languages) }),
      field("guardian_email", "Correo", "email", { required: true }),
      field("guardian_phone_code", "Código país", "select", { options: opts(catalogs.phoneCodes) }),
      field("guardian_phone", "Teléfono", "tel", { required: true }),
      field("family_situation", "Situación familiar", "select", { options: opts(catalogs.familySituations) }),
      field("household_members", "Personas que viven con el estudiante", "textarea"),
      field("siblings", "Hermanos: nombre, edad y relación", "textarea")
    ],
    emergency: [
      field("emergency_1_name", "Contacto de emergencia 1", "text", { required: true }),
      field("emergency_1_phone", "Teléfono emergencia 1", "tel", { required: true }),
      field("emergency_2_name", "Contacto de emergencia 2", "text", { required: true }),
      field("emergency_2_phone", "Teléfono emergencia 2", "tel", { required: true })
    ]
  };

  const forms = {
    inquiry: {
      title: "Inquiry Form",
      access: "public",
      status: "New Inquiry",
      sections: [
        section("Consulta inicial", [trackingCodeField, field("student_names", "Nombre del estudiante o estudiantes", "textarea", { required: true }), field("requested_grade", "Grado solicitado", "select", { options: opts(catalogs.grades), required: true }), field("guardian_name", "Nombre de madre/padre/tutor", "text", { required: true }), field("email", "Correo", "email", { required: true }), field("phone", "Teléfono", "tel", { required: true })]),
        section("Interés familiar", [field("desired_start", "Fecha en que desean iniciar", "date"), field("inspiration", "¿Qué les inspira a matricular en CDE?", "textarea"), field("local_status", "¿Viven localmente o se mudarán a Nosara?", "select", { options: opts(["Vivimos localmente", "Nos mudaremos a Nosara", "Estamos explorando"]) }), field("current_program", "Programa educativo actual", "text"), field("children_in_cde", "¿Ya tienen hijos en CDE?", "radio", { options: catalogs.yesNo }), field("home_language", "Idioma hablado en casa", "search", { options: opts(catalogs.languages) }), field("second_language", "Segundo idioma", "search", { options: opts(catalogs.languages) }), field("payment_plan_interest", "Interés en plan anual o plan de pagos", "select", { options: opts(["Plan anual", "Plan de pagos", "Deseo más información"]) })])
      ]
    },
    application: {
      title: "Enrollment / New Student Application Form",
      access: "token",
      status: "Application Submitted",
      sections: [
        section("Perfil del estudiante", [
          trackingCodeField,
          field("school_year", "Año lectivo", "select", { options: opts(["2026-2027", "2027-2028", "2028-2029"]) }),
          field("student_active", "Estado interno del estudiante", "radio", { options: [option("active", "Activo", "Active"), option("inactive", "Inactivo", "Inactive")] }),
          ...common.studentIdentity.filter((item) => item.name !== "student_id"),
          field("requested_grade", "Grado solicitado", "select", { required: true, options: opts(catalogs.grades) }),
          field("address", "Dirección", "textarea"),
          field("student_photo", "Foto del estudiante", "file", { required: true }),
          field("last_report", "Último reporte escolar", "file")
        ]),
        section("Madre / tutora legal", guardianSet("mother", "madre / tutora")),
        section("Padre / tutor legal", guardianSet("father", "padre / tutor")),
        section("Situación familiar", [
          field("family_situation", "Situación familiar", "select", { options: opts(catalogs.familySituations) }),
          field("household_members", "Personas que viven con el estudiante", "textarea"),
          field("siblings", "Hermanos: nombre, edad y relación", "textarea")
        ]),
        section("Salud, dieta y emergencia", [...common.health, ...common.emergency]),
        section("Proceso educativo", [
          field("current_program", "Programa educativo actual", "textarea"),
          field("current_school", "Centro educativo actual", "text"),
          field("current_educational_program", "Mi hijo/a está actualmente en un programa educativo con docente, tutor o guía educativo.", "checkbox"),
          field("teacher_form_type", "Tipo de Teacher Form requerido", "select", { options: catalogs.teacherFormTypes })
        ]),
        section("Autorizaciones y firma", [
          field("photo_release", "Autorizo a Casa de las Estrellas a fotografiar, grabar y utilizar la imagen, voz, nombre y trabajos escolares del estudiante para fines institucionales, educativos, pedagógicos, documentales y de comunicación, incluyendo expedientes internos, comunicaciones a familias, materiales impresos, sitio web, redes sociales y canales oficiales de la escuela. Esta autorización puede ser revocada por escrito.", "radio", { options: [option("yes", "Sí autorizo", "I authorize"), option("no", "No autorizo", "I do not authorize")], required: true }),
          field("completed_by_name", "Nombre completo de la persona que completa el formulario", "text", { required: true }),
          field("digital_signature", "Firma digital", "signature", { required: true })
        ]),
        section("Documentos adjuntos", [
          field("birth_certificate", "Certificado de nacimiento / identificación", "file", { required: true }),
          field("vaccination_card", "Carné o declaración de vacunas", "file", { required: true }),
          field("additional_documents", "Documentos adicionales", "file", { multiple: true })
        ])
      ]
    },
    reenrollment: {
      title: "Re-Enrollment / Student Update Form",
      access: "token",
      status: "Submitted",
      lookup: true,
      sections: [
        section("Validación", [field("student_id", "Código nuevo", "text", { required: true, hint: "Ejemplo: NN20S21" }), field("birth_year", "Año de nacimiento", "select", { required: true, options: years(2008, 2026) })]),
        section("Confirmación", [field("reenrollment_choice", "Confirmación de reinscripción", "select", { required: true, options: opts(["Sí, confirma reinscripción", "No regresará"]) }), field("not_returning_reason", "Motivo si no regresa", "textarea"), field("student_active", "Estado interno del estudiante", "radio", { options: [option("active", "Activo", "Active"), option("inactive", "Inactivo", "Inactive")] })]),
        section("Datos del estudiante", common.studentIdentity.filter((item) => !["student_id", "birth_year"].includes(item.name))),
        section("Tutores", common.guardian),
        section("Salud, dieta, vacunas y emergencia", [...common.health, ...common.emergency]),
        section("Documentos y firma", [field("missing_documents", "Documentos faltantes", "file", { multiple: true }), field("digital_signature", "Firma digital", "signature", { required: true })])
      ]
    },
    scholarship: {
      title: "Scholarship Application Form",
      access: "configurable",
      status: "Scholarship Application Submitted",
      sections: [
        section("Familia y estudiante", [field("student_type", "Tipo de solicitud", "select", { options: opts(["Estudiante nuevo", "Estudiante actual"]) }), ...common.studentIdentity.slice(0, 6), field("family_name", "Familia", "text"), field("guardian_email", "Correo", "email", { required: true })]),
        section("Información financiera", [field("household_type", "Hogar monoparental o biparental", "select", { options: opts(["Monoparental", "Biparental", "Otro"]) }), field("income", "Ingresos mensuales del hogar", "number"), field("expenses", "Gastos mensuales del hogar", "number"), field("requested_support", "Porcentaje o monto solicitado", "text"), field("reason", "Razón de solicitud", "textarea", { required: true }), field("financial_docs", "Documentos financieros", "file", { multiple: true, required: true })]),
        section("Confirmación", [field("confirm_truth", "Confirmo que la información es verdadera", "checkbox", { required: true }), field("digital_signature", "Firma digital", "signature", { required: true })])
      ]
    },
    "teacher-primary": teacherForm("Primary Confidential Teacher Form", ["Observaciones académicas", "Observaciones socioemocionales", "Recomendación", "¿Requiere placement assessment?"]),
    "teacher-early": teacherForm("Early Childhood Confidential Teacher Form", ["Desarrollo social", "Desarrollo emocional", "Juego", "Ritmo", "Autonomía", "Lenguaje", "Motricidad", "Adaptación al grupo", "Recomendación general"]),
    legal: {
      title: "Legal Forms & Contracts Form",
      access: "token",
      status: "Legal Forms Submitted",
      sections: [
        section("Estudiante", [field("student_id", "Código nuevo", "text", { required: true }), field("student_name", "Nombre completo", "text", { required: true })]),
        section("Documentos legales", ["Enrollment Contract", "Val’s Contract", "Enrollment Form", "Vaccine Affidavit / Vaccine Card", "Off Site General Permission Slip", "I Read the Manual Agreement", "Liability Waiver"].map((name) => field(name.toLowerCase().replace(/[^a-z0-9]+/g, "_"), name, "checkbox"))),
        section("Autorización y firma", [field("photo_release", "Autorizo a Casa de las Estrellas a fotografiar, grabar y utilizar la imagen, voz, nombre y trabajos escolares del estudiante para fines institucionales, educativos, pedagógicos, documentales y de comunicación, incluyendo expedientes internos, comunicaciones a familias, materiales impresos, sitio web, redes sociales y canales oficiales de la escuela. Esta autorización puede ser revocada por escrito.", "radio", { options: [option("yes", "Sí autorizo", "I authorize"), option("no", "No autorizo", "I do not authorize")], required: true }), field("digital_signature", "Firma digital final", "signature", { required: true })])
      ]
    },
    documents: {
      title: "Document Upload Portal",
      access: "token",
      status: "Documents Uploaded",
      lookup: true,
      sections: [
        section("Buscar estudiante", [field("student_id", "Código nuevo", "text", { required: true }), field("birth_year", "Año de nacimiento", "select", { required: true, options: years(2008, 2026) })]),
        section("Documentos", [field("required_documents_status", "Documentos requeridos, recibidos, faltantes o rechazados", "textarea"), field("uploaded_documents", "Subir documentos faltantes o corregidos", "file", { multiple: true, required: true })])
      ]
    }
  };

  function teacherForm(title, prompts) {
    return {
      title,
      access: "token",
      status: "Teacher Form Received",
      sections: [
        section("Estudiante y docente", [field("student_name", "Nombre completo del estudiante", "text", { required: true }), field("student_id", "Código del estudiante si está disponible", "text"), field("current_grade", "Grado actual", "text"), field("teacher_name", "Nombre del docente", "text", { required: true }), field("teacher_email", "Correo del docente", "email", { required: true }), field("school", "Centro educativo actual", "text"), field("relationship", "Relación educativa con el estudiante", "text")]),
        section("Observaciones confidenciales", prompts.map((prompt) => field(prompt.toLowerCase().replace(/[^a-z0-9]+/g, "_"), prompt, prompt.includes("assessment") ? "radio" : "textarea", prompt.includes("assessment") ? { options: catalogs.yesNo } : {})).concat([field("additional_documents", "Documentos adicionales recomendados", "file", { multiple: true }), field("not_parent", "Confirmo que este formulario no fue completado por padres", "checkbox", { required: true })]))
      ]
    };
  }

  function section(title, fields) { return { title: { es: title, en: translateText(title) }, fields }; }
  function field(name, es, type = "text", extra = {}) { return { name, label: { es, en: extra.en || translateText(es) }, type, ...extra }; }
  function years(from, to) { const out = []; for (let y = to; y >= from; y--) out.push(option(String(y))); return out; }
  function guardianSet(prefix, labelText) {
    return [
      field(`${prefix}_name`, `Nombre de ${labelText}`, "text"),
      field(`${prefix}_relation`, "Relación con estudiante", "select", { options: opts(["Madre", "Padre", "Tutor legal", "Encargado", "Otro"]) }),
      field(`${prefix}_lives_with_student`, "¿Vive con el estudiante?", "radio", { options: catalogs.yesNo }),
      field(`${prefix}_nationality`, "Nacionalidad", "search", { options: opts(catalogs.countries) }),
      field(`${prefix}_id_number`, "Número de identificación", "text", { numeric: true }),
      field(`${prefix}_language`, "Idioma preferido", "search", { options: opts(catalogs.languages) }),
      field(`${prefix}_email`, "Correo", "email"),
      field(`${prefix}_phone_code`, "Código país", "select", { options: opts(catalogs.phoneCodes) }),
      field(`${prefix}_phone`, "Teléfono", "tel")
    ];
  }

  function init() {
    bindLanguage();
    const type = qp.get("form") || "inquiry";
    activeForm = forms[type] || forms.inquiry;
    activeForm.type = forms[type] ? type : "inquiry";
    $("#formTitle").textContent = label(activeForm.title);
    $("#formTypeLabel").textContent = `forms.html?form=${activeForm.type}`;
    translateStatic();
    render();
    bindForm();
    gateAccess().then((ok) => {
      if (!ok) return;
      restoreDraft();
      updateStep();
    });
  }

  async function gateAccess() {
    $("#dynamicForm").classList.add("hidden");
    const panel = $("#tokenPanel");
    panel.classList.remove("hidden");
    panel.textContent = tr("tokenChecking");
    const result = await window.CDE_AUTH.validateToken(activeForm.type, qp.get("token"));
    if (!result.ok) {
      panel.textContent = tr("tokenInvalid");
      panel.classList.add("invalid-link");
      return false;
    }
    tokenData = result.data || {};
    panel.textContent = activeForm.access === "public" ? "" : tr("tokenOk");
    panel.classList.toggle("hidden", activeForm.access === "public");
    $("#dynamicForm").classList.remove("hidden");
    return true;
  }

  function render() {
    $("#steps").innerHTML = activeForm.sections.map((sec, index) => `
      <section class="step" data-step="${index}">
        <div class="step-header"><div><p class="step-kicker">${index + 1} / ${activeForm.sections.length}</p><h2>${label(sec.title)}</h2></div></div>
        ${activeForm.lookup && index === 0 ? `<div class="section-intro">${tr("lookup")}: codigo_unico_nuevo + birth_year</div>` : ""}
        <div class="grid">${sec.fields.map(renderField).join("")}</div>
        ${activeForm.lookup && index === 0 ? `<button class="lookup-btn" id="lookupStudentBtn" type="button">${tr("lookup")}</button>` : ""}
      </section>`).join("");
    $("#stepNav").innerHTML = activeForm.sections.map((sec, index) => `<button class="step-link" type="button" data-go="${index}"><span>${index + 1}</span><b>${label(sec.title)}</b></button>`).join("");
  }

  function renderField(f) {
    const req = f.required ? `<span class="required">*</span>` : "";
    const hint = f.hint ? `<small class="hint">${tx(f.hint)}</small>` : "";
    const attrs = `${f.required ? "required" : ""} ${f.readonly ? "readonly" : ""} ${f.numeric ? "inputmode=\"numeric\" pattern=\"[0-9]*\" data-numeric=\"yes\"" : ""}`;
    let control = "";
    if (f.type === "textarea") control = `<textarea name="${f.name}" ${attrs}></textarea>`;
    else if (f.type === "select") control = `<select name="${f.name}" ${attrs}><option value="">${tx("Seleccione")}</option>${(f.options || []).map((o) => `<option value="${o.value}">${label(o)}</option>`).join("")}</select>`;
    else if (f.type === "search") control = `<input name="${f.name}" list="list-${f.name}" ${attrs}><datalist id="list-${f.name}">${(f.options || []).map((o) => `<option value="${o.value}">${label(o)}</option>`).join("")}</datalist>`;
    else if (f.type === "radio") control = `<div class="options">${(f.options || []).map((o) => `<label class="choice"><input type="radio" name="${f.name}" value="${o.value}" ${f.required ? "required" : ""}> ${label(o)}</label>`).join("")}</div>`;
    else if (f.type === "checkbox") control = `<label class="check-card"><input type="checkbox" name="${f.name}" value="yes" ${f.required ? "required" : ""}><span>${label(f.label)}</span></label>`;
    else if (f.type === "file") control = `<input type="file" name="${f.name}" ${f.multiple ? "multiple" : ""} ${f.required ? "required" : ""}><div class="file-list" data-file-list="${f.name}"></div><small class="hint">${tr("fileHint")}</small>`;
    else if (f.type === "signature") control = `<div class="signature-pad"><canvas width="900" height="260" data-signature="${f.name}"></canvas><input type="hidden" name="${f.name}" ${f.required ? "required" : ""}><button type="button" class="remove-btn" data-clear-signature="${f.name}">${tx("Borrar firma")}</button></div>`;
    else control = `<input type="${f.type}" name="${f.name}" ${attrs}>`;
    return `<div class="field ${f.type === "textarea" || f.type === "file" || f.type === "signature" ? "full" : ""}" data-wrap="${f.name}"><label>${label(f.label)} ${f.type === "checkbox" ? "" : req}</label>${control}${hint}</div>`;
  }

  function bindForm() {
    $("#nextBtn").addEventListener("click", () => { if (validateStep()) { currentStep++; updateStep(); } });
    $("#prevBtn").addEventListener("click", () => { currentStep--; updateStep(); });
    $("#saveBtn").addEventListener("click", saveDraft);
    $("#dynamicForm").addEventListener("submit", submit);
    $("#stepNav").addEventListener("click", (event) => { const btn = event.target.closest("[data-go]"); if (btn) { currentStep = Number(btn.dataset.go); updateStep(); } });
    $("#steps").addEventListener("input", (event) => {
      if (event.target.dataset.numeric === "yes") event.target.value = event.target.value.replace(/\D/g, "");
      if (event.target.name === "birth_date") setValue("calculated_age", calcAge(event.target.value));
      if (event.target.type === "file") renderFiles(event.target);
      scheduleDraft();
    });
    $("#steps").addEventListener("click", (event) => {
      if (event.target.id === "lookupStudentBtn") lookupStudent();
      const clear = event.target.closest("[data-clear-signature]");
      if (clear) clearSignature(clear.dataset.clearSignature);
    });
    bindSignatures();
  }

  function updateStep() {
    currentStep = Math.max(0, Math.min(currentStep, activeForm.sections.length - 1));
    $$(".step").forEach((step, index) => step.classList.toggle("active", index === currentStep));
    $$(".step-link").forEach((btn, index) => btn.classList.toggle("active", index === currentStep));
    $("#prevBtn").disabled = currentStep === 0;
    $("#nextBtn").classList.toggle("hidden", currentStep === activeForm.sections.length - 1);
    $("#submitBtn").classList.toggle("hidden", currentStep !== activeForm.sections.length - 1);
    $("#progressBar").style.width = `${((currentStep + 1) / activeForm.sections.length) * 100}%`;
  }

  function validateStep() {
    let ok = true;
    const step = $(`.step[data-step="${currentStep}"]`);
    step.querySelectorAll("[required]").forEach((el) => {
      const valid = el.type === "checkbox" ? el.checked : Boolean(el.value);
      el.closest(".field")?.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    showMessage(ok ? "" : tr("required"));
    return ok;
  }

  function collect() {
    const data = { form_type: activeForm.type, source_form: activeForm.type, current_status: activeForm.status, school_year: cfg.schoolYear, token: qp.get("token") || "", dashboard_key: "" };
    new FormData($("#dynamicForm")).forEach((value, key) => { if (!(value instanceof File)) data[key] = value; });
    data.school_year = data.school_year || cfg.schoolYear;
    data.student_id = data.student_id || tokenData.student_id || getTrackingCode();
    data.dashboard_key = data.student_id ? `${data.student_id}_${cfg.schoolYear}` : "";
    return data;
  }

  async function collectFiles() {
    const files = [];
    for (const input of $$("input[type=file]")) {
      for (const file of input.files) files.push({ field: input.name, name: file.name, mimeType: file.type || "application/octet-stream", size: file.size, base64: await fileToBase64(file) });
    }
    return files;
  }

  async function submit(event) {
    event.preventDefault();
    if (!validateAll()) return;
    $("#submitBtn").disabled = true;
    try {
      const payload = { form_type: activeForm.type, data: collect(), files: await collectFiles() };
      const res = await window.CDE_AUTH.api("saveFormSubmission", payload);
      if (!res.ok) throw new Error(res.error || "Submission failed");
      localStorage.removeItem(draftKey());
      $("#dynamicForm").classList.add("hidden");
      $("#successPanel").classList.remove("hidden");
      $("#successTitle").textContent = tr("success");
    } catch (error) {
      showMessage(String(error.message || error));
    } finally {
      $("#submitBtn").disabled = false;
    }
  }

  function validateAll() {
    for (let i = 0; i < activeForm.sections.length; i++) {
      currentStep = i;
      updateStep();
      if (!validateStep()) return false;
    }
    currentStep = activeForm.sections.length - 1;
    updateStep();
    return true;
  }

  async function lookupStudent() {
    const data = collect();
    if (!data.student_id || !data.birth_year) return showMessage(tr("lookupMissing"));
    let result;
    try {
      result = await window.CDE_AUTH.api("lookupStudent", { codigo_unico_nuevo: data.student_id, studentId: data.student_id, birth_year: data.birth_year, verificationBirthYear: data.birth_year });
    } catch (error) {
      result = { ok: false, error: String(error) };
    }
    if (!result.ok || !result.data) {
      const local = findLocalStudent(data.student_id, data.birth_year);
      if (!local) return showMessage(tr("lookupMissing"));
      result = { ok: true, data: local };
    }
    fill(normalizeStudentForForm(result.data));
    showMessage(tr("lookupOk"), "ok");
  }

  function fill(data) {
    Object.entries(data).forEach(([key, value]) => setValue(key, value));
  }

  function setValue(name, value) {
    const els = $$(`[name="${CSS.escape(name)}"]`);
    if (!els.length) return;
    if (els[0].type === "radio") els.forEach((el) => el.checked = el.value === value);
    else if (els[0].type === "checkbox") els[0].checked = value === "yes" || value === true;
    else if (els[0].type !== "file") els[0].value = value || "";
  }

  function saveDraft() {
    localStorage.setItem(draftKey(), JSON.stringify(collect()));
    $("#draftStatus").textContent = tr("saved");
  }

  let draftTimer;
  function scheduleDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 600);
  }

  function restoreDraft() {
    try { fill(JSON.parse(localStorage.getItem(draftKey()) || "{}")); } catch (error) {}
    ensureTrackingCode();
    autofillFromTrackingCode();
  }

  function draftKey() {
    return `${cfg.localDraftPrefix}${activeForm.type}_${qp.get("token") || "public"}`;
  }

  function ensureTrackingCode() {
    const input = $(`[name="student_id"]`);
    if (!input || input.value) return;
    input.value = tokenData.student_id || qp.get("student_id") || getTrackingCode();
  }

  function autofillFromTrackingCode() {
    const code = $(`[name="student_id"]`)?.value;
    if (!code) return;
    const local = findLocalStudent(code);
    if (local) fill(normalizeStudentForForm(local));
  }

  function findLocalStudent(code, birthYear = "") {
    const studentId = String(code || "").trim().toUpperCase();
    return (window.CDE_STUDENTS || []).find((row) => {
      const sameCode = String(row.codigo_unico_nuevo || row.student_id || "").trim().toUpperCase() === studentId;
      const sameYear = !birthYear || String(row.yyyy || row.birth_year || "").trim() === String(birthYear).trim();
      return sameCode && sameYear;
    });
  }

  function normalizeStudentForForm(row) {
    const normalized = {
      ...row,
      student_id: row.student_id || row.codigo_unico_nuevo || "",
      student_names: row.student_names || row.student_name || row.nombre_completo || "",
      first_name: row.first_name || row.nombre || "",
      last_name_1: row.last_name_1 || row.apellido1 || "",
      last_name_2: row.last_name_2 || row.apellido2 || "",
      student_name: row.student_name || row.nombre_completo || "",
      birth_year: row.birth_year || row.yyyy || "",
      birth_date: row.birth_date || row.fecha_nacimiento_iso || "",
      grade: row.grade || row.clase_grado_2026_27 || "",
      requested_grade: row.requested_grade || row.clase_grado_2026_27 || "",
      email: row.email || row.guardian_email || row.tutor1_email || "",
      phone: row.phone || row.guardian_phone || row.tutor1_telefono || "",
      nationality: row.nationality || row.nacionalidad_pais || "",
      primary_language: row.primary_language || row.idioma_principal || "",
      allergies: row.allergies || row.alergias_o_dieta || "",
      eats_eggs: row.eats_eggs || row.vegetariano_consume_huevo || "",
      id_number: row.id_number || String(row.identificacion_numerica || "").replace(/\D/g, ""),
      guardian_name: row.guardian_name || row.tutor1_nombre || "",
      guardian_email: row.guardian_email || row.tutor1_email || "",
      guardian_phone: row.guardian_phone || row.tutor1_telefono || "",
      mother_name: row.mother_name || row.tutor1_nombre || "",
      mother_email: row.mother_email || row.tutor1_email || "",
      mother_phone: row.mother_phone || row.tutor1_telefono || "",
      father_name: row.father_name || row.tutor2_nombre || "",
      father_email: row.father_email || row.tutor2_email || "",
      father_phone: row.father_phone || row.tutor2_telefono || ""
    };
    normalized.calculated_age = calcAge(normalized.birth_date);
    return normalized;
  }

  function getTrackingCode() {
    const key = `${draftKey()}_tracking_code`;
    let code = localStorage.getItem(key);
    if (!code) {
      const now = new Date();
      const stamp = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
      const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
      code = `INT${stamp}${suffix}`;
      localStorage.setItem(key, code);
    }
    return code;
  }

  function bindLanguage() {
    $$(".lang-btn").forEach((btn) => btn.addEventListener("click", () => {
      const currentData = activeForm ? collect() : {};
      lang = btn.dataset.lang;
      $$(".lang-btn").forEach((item) => item.classList.toggle("active", item === btn));
      translateStatic();
      $("#formTitle").textContent = label(activeForm.title);
      render();
      fill(currentData);
      bindSignatures();
      updateStep();
    }));
  }

  function translateStatic() {
    $$("[data-i18n]").forEach((node) => node.textContent = tr(node.dataset.i18n));
  }

  function showMessage(text, type = "error") {
    $("#formMessages").innerHTML = text ? `<div class="alert ${type === "ok" ? "ok" : ""}">${text}</div>` : "";
  }

  function renderFiles(input) {
    const list = $(`[data-file-list="${CSS.escape(input.name)}"]`);
    if (list) list.innerHTML = Array.from(input.files).map((file) => `<span>${file.name}</span>`).join("");
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function bindSignatures() {
    $$("canvas[data-signature]").forEach((canvas) => {
      const name = canvas.dataset.signature;
      const hidden = $(`[name="${CSS.escape(name)}"]`);
      const ctx = canvas.getContext("2d");
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#155e70";
      let drawing = false;
      const point = (event) => {
        const rect = canvas.getBoundingClientRect();
        const p = event.touches?.[0] || event;
        return { x: (p.clientX - rect.left) * (canvas.width / rect.width), y: (p.clientY - rect.top) * (canvas.height / rect.height) };
      };
      canvas.onpointerdown = (event) => { drawing = true; const p = point(event); ctx.beginPath(); ctx.moveTo(p.x, p.y); event.preventDefault(); };
      canvas.onpointermove = (event) => { if (!drawing) return; const p = point(event); ctx.lineTo(p.x, p.y); ctx.stroke(); hidden.value = "signed"; event.preventDefault(); };
      window.addEventListener("pointerup", () => drawing = false);
    });
  }

  function clearSignature(name) {
    const canvas = $(`canvas[data-signature="${CSS.escape(name)}"]`);
    canvas?.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    setValue(name, "");
  }

  function calcAge(value) {
    if (!value) return "";
    const birth = new Date(`${value}T12:00:00`);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) age--;
    return Number.isFinite(age) ? String(age) : "";
  }

  document.addEventListener("DOMContentLoaded", init);
})();
