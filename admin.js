(function () {
  const modules = ["Dashboard", "Seguimiento de proceso", "Students", "Inquiries", "New Admissions", "Re-enrollment", "Scholarships", "Teacher Reviews", "Documents", "Payments / Finance Review", "Google Calendar", "Emails", "INS", "Drive", "Settings", "Audit Log"];
  const formLinks = [
    ["inquiry", "Consulta inicial"],
    ["application", "Formulario de admisión / matrícula"],
    ["reenrollment", "Reinscripción / actualización"],
    ["scholarship", "Solicitud de beca"],
    ["teacher-primary", "Teacher Form - Primary"],
    ["teacher-early", "Teacher Form - Early Childhood"],
    ["legal", "Documentos legales"],
    ["documents", "Carga de documentos"]
  ];
  const filters = ["All", ...window.CDE_CATALOGS.admissionsStatuses, ...window.CDE_CATALOGS.reenrollmentStatuses, ...window.CDE_CATALOGS.scholarshipStatuses];
  const adminText = {
    "Seguimiento de proceso": "Process follow-up",
    "Students": "Students",
    "Inquiries": "Inquiries",
    "New Admissions": "New Admissions",
    "Re-enrollment": "Re-enrollment",
    "Scholarships": "Scholarships",
    "Teacher Reviews": "Teacher Reviews",
    "Documents": "Documents",
    "Payments / Finance Review": "Payments / Finance Review",
    "Google Calendar": "Google Calendar",
    "Emails": "Emails",
    "INS": "INS",
    "Drive": "Drive",
    "Settings": "Settings",
    "Audit Log": "Audit Log",
    "Estudiantes matriculados": "Enrolled students",
    "En proceso": "In process",
    "Pendientes de confirmar": "Pending confirmation",
    "Total estudiantes": "Total students",
    "Consultas nuevas": "New inquiries",
    "Aplicaciones enviadas": "Applications submitted",
    "Documentos pendientes": "Pending documents",
    "Becas": "Scholarships",
    "Matriculado": "Enrolled",
    "Pendiente de confirmar": "Pending confirmation",
    "Inactivo": "Inactive",
    "Estudiante": "Student",
    "Interesado": "Prospect",
    "Consulta inicial": "Initial inquiry",
    "Formulario de admisión / matrícula": "Admissions / enrollment form",
    "Reinscripción / actualización": "Re-enrollment / update",
    "Solicitud de beca": "Scholarship application",
    "Documentos legales": "Legal documents",
    "Carga de documentos": "Document upload",
    "Mostrando": "Showing",
    "Limpiar filtro": "Clear filter",
    "Estudiante": "Student",
    "Grado": "Grade",
    "Estado": "Status",
    "Tipo": "Type",
    "Encargado": "Guardian",
    "Acciones": "Actions",
    "Vista previa": "Preview",
    "Descargar perfil individual": "Download individual profile",
    "Estudiante / interesado": "Student / prospect",
    "Formulario a enviar": "Form to send",
    "Enviar link": "Send link",
    "Enviar recordatorio": "Send reminder",
    "Código": "Code",
    "Nombre": "Name",
    "Último formulario enviado": "Last form sent",
    "Fecha envío": "Sent date",
    "Recordatorio": "Reminder",
    "Siguiente acción": "Next action",
    "Seleccione estudiante y formulario.": "Select a student and a form.",
    "No se pudo enviar.": "Could not send.",
    "Recordatorio enviado y registrado.": "Reminder sent and recorded.",
    "Link enviado y registrado.": "Link sent and recorded.",
    "Perfil del estudiante": "Student profile",
    "Grado / clase": "Grade / class",
    "Fecha de nacimiento": "Date of birth",
    "Día / mes / año": "Day / month / year",
    "Nacionalidad": "Nationality",
    "Idioma principal": "Primary language",
    "Alergias o dieta": "Allergies or diet",
    "Vegetariano consume huevo": "Vegetarian eats eggs",
    "Encargado 1": "Guardian 1",
    "Encargado 2": "Guardian 2",
    "Identificación": "Identification",
    "Notas": "Notes",
    "Sin nombre": "No name",
    "sin código": "no code",
    "Inquiry Call": "Inquiry Call",
    "Crear evento de llamada de admisiones": "Create admissions call event",
    "Teacher Interview": "Teacher Interview",
    "Crear entrevista docente": "Create teacher interview",
    "Scholarship Interview": "Scholarship Interview",
    "Crear entrevista de beca": "Create scholarship interview",
    "Internal Review Meeting": "Internal Review Meeting",
    "Crear reunión interna": "Create internal meeting",
    "Preview, envío individual o envío filtrado": "Preview, individual send or filtered send",
    "Marcar pago confirmado o deuda pendiente": "Mark payment confirmed or pending debt",
    "Confirmar matrícula": "Confirm enrollment",
    "Confirmar pago de reinscripción": "Confirm re-enrollment payment",
    "Access tokens": "Access tokens",
    "Crear enlaces con token": "Create token links",
    "Document requirements": "Document requirements",
    "Configurar documentos por proceso": "Configure documents by process",
    "Users and departments": "Users and departments",
    "Configurar usuarios internos": "Configure internal users",
    "Preparar": "Prepare",
    "Actualizar": "Refresh"
  };
  let active = "Dashboard";
  let records = [];
  let quickFilter = "";
  let lang = window.CDE_CONFIG.defaultLanguage || "es";

  const $ = (selector) => document.querySelector(selector);
  const tr = (key) => (window.CDE_I18N[lang] && window.CDE_I18N[lang][key]) || key;
  const t = (text) => lang === "en" ? (adminText[text] || text) : text;

  function init() {
    renderNav();
    renderFilters();
    $("#unlockBtn").addEventListener("click", unlock);
    $("#refreshBtn").addEventListener("click", load);
    bindLanguage();
    $("#statusFilter").addEventListener("change", renderModule);
    $("#adminSearch").addEventListener("input", renderModule);
    $("#metricGrid").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-quick-filter]");
      if (!btn) return;
      quickFilter = btn.dataset.quickFilter;
      active = "Students";
      renderNav();
      renderModule();
    });
    if (window.CDE_AUTH.adminUnlocked()) showApp();
  }

  function unlock() {
    if (!window.CDE_AUTH.unlockAdmin($("#adminPin").value)) {
      $("#pinMessage").innerHTML = `<div class="alert">${tr("invalidPin")}</div>`;
      return;
    }
    showApp();
  }

  function showApp() {
    $("#pinGate").classList.add("hidden");
    $("#adminApp").classList.remove("hidden");
    load();
  }

  function renderNav() {
    $("#adminNav").innerHTML = modules.map((name) => `<button class="admin-nav-btn ${name === active ? "active" : ""}" type="button" data-module="${name}">${t(name)}</button>`).join("");
    $("#adminNav").onclick = (event) => {
      const btn = event.target.closest("[data-module]");
      if (!btn) return;
      active = btn.dataset.module;
      document.querySelectorAll(".admin-nav-btn").forEach((item) => item.classList.toggle("active", item === btn));
      renderModule();
    };
  }

  function renderFilters() {
    $("#statusFilter").innerHTML = filters.map((item) => `<option value="${item}">${item}</option>`).join("");
  }

  async function load() {
    let res = { ok: false };
    try { res = await window.CDE_AUTH.api("syncDashboardData", {}); } catch (error) { res = { ok: false, error: String(error) }; }
    const localRecords = normalizeRecords(window.CDE_STUDENTS || []);
    records = res.ok && Array.isArray(res.records) && res.records.length ? normalizeRecords(res.records) : (localRecords.length ? localRecords : demoRecords());
    renderMetrics();
    renderModule();
  }

  function renderMetrics() {
    const metricList = [
      ["Estudiantes matriculados", countGroup("Matriculado"), "Matriculado"],
      ["En proceso", countGroup("En proceso"), "En proceso"],
      ["Pendientes de confirmar", countGroup("Pendiente de confirmar"), "Pendiente de confirmar"],
      ["Total estudiantes", records.length, ""],
      ["Consultas nuevas", count("New Inquiry"), "New Inquiry"],
      ["Aplicaciones enviadas", count("Application Submitted"), "Application Submitted"],
      ["Documentos pendientes", count("Pending Documents"), "Pending Documents"],
      ["Becas", count("Scholarship Application Submitted"), "Scholarship Application Submitted"]
    ];
    $("#metricGrid").innerHTML = metricList.map(([label, value, filter]) => `<button class="metric" type="button" data-quick-filter="${filter}"><span>${t(label)}</span><strong>${value}</strong></button>`).join("");
  }

  function renderModule() {
    $("#moduleTitle").textContent = t(active);
    if (active === "Seguimiento de proceso") return renderFollowUp();
    if (["Google Calendar", "Emails", "Payments / Finance Review", "Settings"].includes(active)) return renderActions();
    const filtered = records.filter(matchModule).filter(matchFilter).filter(matchQuickFilter).filter(matchSearch);
    $("#moduleContent").innerHTML = `${quickFilter ? `<div class="active-filter">${t("Mostrando")}: <strong>${t(quickFilter)}</strong><button type="button" id="clearQuickFilter">${t("Limpiar filtro")}</button></div>` : ""}
      <div id="profilePreview" class="admin-card profile-preview hidden"></div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>${t("Estudiante")}</th><th>${t("Grado")}</th><th>${t("Estado")}</th><th>${t("Tipo")}</th><th>${t("Encargado")}</th><th>${t("Acciones")}</th></tr></thead><tbody>${filtered.map(row).join("")}</tbody></table></div>`;
    $("#moduleContent").querySelector("#clearQuickFilter")?.addEventListener("click", () => { quickFilter = ""; renderMetrics(); renderModule(); });
    $("#moduleContent").querySelectorAll("[data-preview]").forEach((btn) => btn.addEventListener("click", () => renderProfile(btn.dataset.preview)));
    $("#moduleContent").querySelectorAll("[data-download]").forEach((btn) => btn.addEventListener("click", () => downloadProfile(btn.dataset.download)));
  }

  function renderActions() {
    const cards = {
      "Google Calendar": [["Inquiry Call", "Crear evento de llamada de admisiones"], ["Teacher Interview", "Crear entrevista docente"], ["Scholarship Interview", "Crear entrevista de beca"], ["Internal Review Meeting", "Crear reunión interna"]],
      "Emails": window.CDE_CATALOGS.emailTemplates.map((name) => [name, "Preview, envío individual o envío filtrado"]),
      "Payments / Finance Review": [["Application Fee", "Marcar pago confirmado o deuda pendiente"], ["Matrícula", "Confirmar matrícula"], ["Reinscripción", "Confirmar pago de reinscripción"]],
      "Settings": [["Access tokens", "Crear enlaces con token"], ["Document requirements", "Configurar documentos por proceso"], ["Users and departments", "Configurar usuarios internos"]]
    }[active] || [];
    $("#moduleContent").innerHTML = `<div class="action-grid">${cards.map(([title, body]) => `<article class="action-card"><h3>${t(title)}</h3><p>${t(body)}</p><button class="btn secondary" type="button">${t("Preparar")}</button></article>`).join("")}</div>`;
  }

  function renderFollowUp() {
    const filtered = records.filter(matchFilter).filter(matchSearch);
    $("#moduleContent").innerHTML = `
      <section class="admin-card follow-card">
        <div class="follow-controls">
          <div class="field">
            <label>${t("Estudiante / interesado")}</label>
            <select id="followStudent">${records.map((item) => `<option value="${item.student_id || ""}">${item.student_name || item.student_names || t("Sin nombre")} - ${item.student_id || t("sin código")}</option>`).join("")}</select>
          </div>
          <div class="field">
            <label>${t("Formulario a enviar")}</label>
            <select id="followForm">${formLinks.map(([value, name]) => `<option value="${value}">${t(name)}</option>`).join("")}</select>
          </div>
          <button id="sendFormLinkBtn" class="btn primary" type="button">${t("Enviar link")}</button>
          <button id="sendReminderBtn" class="btn secondary" type="button">${t("Enviar recordatorio")}</button>
        </div>
        <div id="followMessage" class="form-messages"></div>
      </section>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>${t("Código")}</th><th>${t("Nombre")}</th><th>${t("Estado")}</th><th>${t("Último formulario enviado")}</th><th>${t("Fecha envío")}</th><th>${t("Recordatorio")}</th><th>${t("Siguiente acción")}</th></tr></thead>
          <tbody>${filtered.map(followRow).join("")}</tbody>
        </table>
      </div>`;
    $("#sendFormLinkBtn")?.addEventListener("click", () => sendFollowUp("sendFormLink"));
    $("#sendReminderBtn")?.addEventListener("click", () => sendFollowUp("sendFormReminder"));
  }

  function followRow(item) {
    return `<tr><td>${item.student_id || ""}</td><td>${item.student_name || item.student_names || ""}</td><td><span class="badge">${item.current_status || ""}</span></td><td>${item.last_form_link_sent || ""}</td><td>${formatDate(item.last_form_link_sent_at)}</td><td>${formatDate(item.last_reminder_sent_at)}</td><td>${item.next_action || ""}</td></tr>`;
  }

  async function sendFollowUp(action) {
    const studentId = $("#followStudent")?.value || "";
    const formType = $("#followForm")?.value || "";
    if (!studentId || !formType) return showFollowMessage(t("Seleccione estudiante y formulario."), "error");
    const record = records.find((item) => String(item.student_id) === String(studentId)) || {};
    const email = record.guardian_email || record.email || record.mother_email || record.father_email || "";
    let res;
    try {
      res = await window.CDE_AUTH.api(action, { student_id: studentId, form_type: formType, email, public_base_url: location.href.replace(/admin\.html.*$/, "") });
    } catch (error) {
      res = { ok: false, error: String(error) };
    }
    if (!res.ok) return showFollowMessage(res.error || t("No se pudo enviar."), "error");
    showFollowMessage(action === "sendFormReminder" ? t("Recordatorio enviado y registrado.") : t("Link enviado y registrado."), "ok");
    await load();
  }

  function showFollowMessage(text, type) {
    const node = $("#followMessage");
    if (node) node.innerHTML = `<div class="alert ${type === "ok" ? "ok" : ""}">${text}</div>`;
  }

  function formatDate(value) {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString("es-CR");
  }

  function row(item) {
    return `<tr><td><div class="student-cell">${avatar(item)}<div><strong>${item.student_name || ""}</strong><small>${item.student_id || ""}</small></div></div></td><td>${item.grade || ""}</td><td><span class="badge">${t(item.current_status || "")}</span></td><td>${t(item.record_type || "Estudiante")}</td><td>${item.guardian_name || ""}</td><td class="row-actions"><button class="btn secondary" type="button" data-preview="${item.student_id || ""}">${t("Vista previa")}</button><button class="btn secondary" type="button" data-download="${item.student_id || ""}">${t("Descargar perfil individual")}</button></td></tr>`;
  }

  function avatar(item) {
    if (item.photo_preview_url) return `<img class="student-avatar" src="${item.photo_preview_url}" alt="${item.student_name || "Estudiante"}">`;
    return `<span class="student-avatar initials">${item.student_initials || initials(item.student_name)}</span>`;
  }

  function renderProfile(studentId) {
    const item = records.find((record) => String(record.student_id) === String(studentId));
    if (!item) return;
    const fields = [
      ["Código", item.student_id],
      ["Nombre", item.student_name],
      ["Grado / clase", item.grade],
      ["Estado", t(item.current_status || "")],
      ["Fecha de nacimiento", item["fecha_nacimiento_dd/mm/yyyy"]],
      ["Día / mes / año", [item.dia, item.mes, item.yyyy].filter(Boolean).join(" / ")],
      ["Nacionalidad", item.nacionalidad_pais],
      ["Idioma principal", item.idioma_principal],
      ["Alergias o dieta", item.alergias_o_dieta],
      ["Vegetariano consume huevo", item.vegetariano_consume_huevo],
      ["Encargado 1", [item.tutor1_nombre, item.tutor1_email, item.tutor1_telefono].filter(Boolean).join(" · ")],
      ["Encargado 2", [item.tutor2_nombre, item.tutor2_email, item.tutor2_telefono].filter(Boolean).join(" · ")],
      ["Identificación", item.identificacion_numerica],
      ["Documents", docsSummary(item)],
      ["Notas", item.notas || item.needs_review]
    ];
    const node = $("#profilePreview");
    node.classList.remove("hidden");
    node.innerHTML = `<div class="profile-head">${avatar(item)}<div><p class="eyebrow">${t("Perfil del estudiante")}</p><h3>${item.student_name || ""}</h3><span class="badge">${t(item.current_status || "")}</span></div></div><dl class="profile-grid">${fields.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${v || ""}</dd></div>`).join("")}</dl>`;
    node.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function downloadProfile(studentId) {
    const item = records.find((record) => String(record.student_id) === String(studentId));
    if (!item) return;
    const blob = new Blob([JSON.stringify(item, null, 2)], { type: "application/json;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${item.student_id || "perfil"}-${(item.student_name || "estudiante").replace(/[^a-z0-9]+/gi, "-")}.json`;
    document.body.appendChild(link);
    link.click();
    URL.revokeObjectURL(link.href);
    link.remove();
  }

  function matchFilter(item) {
    const selected = $("#statusFilter").value;
    return selected === "All" || item.current_status === selected;
  }

  function matchModule(item) {
    if (active === "Dashboard" || active === "Students") return true;
    if (active === "Inquiries") return item.current_status === "New Inquiry" || item.record_type === "Interesado";
    if (active === "New Admissions") return ["En proceso", "Application Submitted", "Form Link Sent", "Pending Documents"].includes(item.current_status);
    if (active === "Re-enrollment") return ["Matriculado", "Pendiente de confirmar", "Re-enrollment Sent", "Submitted"].includes(item.current_status);
    if (active === "Scholarships") return item.beca || item.current_status === "Scholarship Application Submitted";
    if (active === "Documents") return ["Pending Documents", "Documents Uploaded"].includes(item.current_status) || item.enrollment_form || item.vaccination_affidavit || item.photo_use_authorization;
    return true;
  }

  function matchQuickFilter(item) {
    return !quickFilter || item.current_status === quickFilter;
  }

  function matchSearch(item) {
    const q = $("#adminSearch").value.toLowerCase().trim();
    if (!q) return true;
    return Object.values(item).join(" ").toLowerCase().includes(q);
  }

  function count(status) {
    return records.filter((item) => item.current_status === status).length;
  }

  function countGroup(status) {
    return records.filter((item) => item.current_status === status).length;
  }

  function normalizeRecords(items) {
    return (items || []).map((item) => {
      const studentName = item.student_name || item.nombre_completo || [item.nombre, item.apellido1, item.apellido2].filter(Boolean).join(" ");
      return {
        ...item,
        student_id: item.student_id || item.codigo_unico_nuevo || "",
        student_name: studentName,
        grade: item.grade || item.clase_grado_2026_27 || item.nivel_grado || "",
        current_status: item.current_status || inferStatus(item),
        record_type: item.record_type || "Estudiante",
        guardian_name: item.guardian_name || item.tutor1_nombre || item.tutor2_nombre || "",
        guardian_email: item.guardian_email || item.tutor1_email || item.tutor2_email || "",
        guardian_phone: item.guardian_phone || item.tutor1_telefono || item.tutor2_telefono || "",
        student_initials: item.student_initials || initials(studentName),
        next_action: item.next_action || ""
      };
    });
  }

  function inferStatus(item) {
    const active = String(item.estado_estudiante || "").toLowerCase() === "activo";
    const paid = yes(item.reenrolled_new) || yes(item.matricula_paid);
    if (!active) return "Inactivo";
    if (paid) return "Matriculado";
    if (String(item.estado_codigo || "").toLowerCase().includes("pendiente")) return "Pendiente de confirmar";
    return "En proceso";
  }

  function yes(value) {
    return ["si", "sí", "yes", "true", "1"].includes(String(value || "").trim().toLowerCase());
  }

  function initials(name) {
    return String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  }

  function docsSummary(item) {
    const docs = ["enrollment_form", "vaccination_affidavit", "photo_use_authorization", "recent_photo", "student_passport_birth_certificate", "parents_passports_ids", "vaccination_health_records"].map((key) => `${key.replace(/_/g, " ")}: ${item[key] || ""}`);
    return docs.join(" · ");
  }

  function bindLanguage() {
    document.querySelectorAll(".lang-btn").forEach((btn) => btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach((item) => item.classList.toggle("active", item === btn));
      translateStatic();
      renderNav();
      renderMetrics();
      renderModule();
    }));
    translateStatic();
  }

  function translateStatic() {
    document.querySelectorAll("[data-i18n]").forEach((node) => node.textContent = tr(node.dataset.i18n));
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => node.setAttribute("placeholder", tr(node.dataset.i18nPlaceholder)));
    $("#refreshBtn").textContent = t("Actualizar");
  }

  function demoRecords() {
    return [
      { student_id: "NN20S21", student_name: "Saul Neira Navascués", grade: "Casa Aurora", current_status: "Re-enrollment Sent", department: "Admissions", next_action: "Esperar formulario", drive_folder_link: "" },
      { student_id: "MX05C21", student_name: "Cassius McKay", grade: "Casa Sol", current_status: "Pending Documents", department: "Admissions", next_action: "Solicitar documentos", drive_folder_link: "" },
      { student_id: "RX06L17", student_name: "Luciana Rojas", grade: "Fourth Grade", current_status: "Finance Review", department: "Finance", next_action: "Confirmar matrícula", drive_folder_link: "" }
    ];
  }

  document.addEventListener("DOMContentLoaded", init);
})();
