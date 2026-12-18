document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("quoteForm");
  const status = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name") || "there";
      const service = data.get("service") || "security service";
      status.textContent = `Thanks, ${name}! Your request for "${service}" has been recorded for AlarmLock NZ (demo mode).`;
      form.reset();
    });
  }
});
