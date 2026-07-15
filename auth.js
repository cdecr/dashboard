(function () {
  const cfg = window.CDE_CONFIG;

  async function api(action, payload = {}) {
    if (!cfg.appsScriptUrl || cfg.appsScriptUrl.includes("PASTE")) {
      return { ok: false, error: "Apps Script URL is not configured." };
    }
    const res = await fetch(cfg.appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action, ...payload })
    });
    return res.json();
  }

  async function validateToken(formType, token) {
    const access = cfg.formAccess[formType] || "token";
    if (access === "public") return { ok: true, public: true };
    const test = localTestToken();
    if (!token && test) return { ok: true, data: test };
    if (!token) return { ok: false };
    try {
      return await api("validateToken", { token, form_type: formType });
    } catch (error) {
      return { ok: false, error: String(error) };
    }
  }

  function unlockAdmin(pin) {
    const ok = String(pin || "") === String(cfg.adminPin || "");
    if (ok) sessionStorage.setItem("cde_admin_unlocked", "yes");
    return ok;
  }

  function adminUnlocked() {
    return sessionStorage.getItem("cde_admin_unlocked") === "yes";
  }

  function localTestToken() {
    const params = new URLSearchParams(location.search);
    const host = location.hostname;
    const local = location.protocol === "file:" || host === "localhost" || host === "127.0.0.1";
    if (!local || params.get("test") !== "luciana") return null;
    return {
      token: "LOCAL-LUCIANA",
      form_type: params.get("form") || "",
      student_id: params.get("student_id") || "RX06L17",
      email: "gonzalezdayana.ac@gmail.com",
      status: "active",
      used: "no"
    };
  }

  window.CDE_AUTH = { api, validateToken, unlockAdmin, adminUnlocked };
})();
