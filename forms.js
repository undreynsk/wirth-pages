/* WirthSim - the site's two mail forms.

   Both work the same way: the visitor fills in the form, the data is e-mailed
   via Web3Forms (a static site cannot send mail itself), and the form is then
   replaced by whatever sits in the success block next to it.

     data-mailform="download"  on the landing page - the success block holds
                               the file list, so the files stay behind the form
     data-mailform="contact"   on kontakt.html - the success block is a thank you

   The mail has to reach TWO inboxes and the free Web3Forms plan has no CC, so
   one request goes out per access key, one key per recipient.

   SETUP - a recipient is added by pasting their Web3Forms access key below:
     go to https://web3forms.com, enter the recipient address, confirm it, copy
     the key here. Until a real key is set no mail is sent, and the success
     block is shown all the same: an outage at a third party must never stop a
     visitor from downloading. */
(function () {
  "use strict";

  /* ──────────────────────────── CONFIG ──────────────────────────── */
  var ACCESS_KEYS = [
    "2189cfb6-9e4f-43ae-9b06-39cc7fb5f3a4", // recipient #1 - andrey.nsk@gmail.com
    "620aed3f-e94e-4808-aa62-67b083d0cfc1"  // recipient #2 - hermann.wirth@wirthsim.com
  ];
  var ENDPOINT = "https://api.web3forms.com/submit";

  var SUBJECTS = {
    download: "WirthSim - neue Download-Anfrage",
    contact: "WirthSim - neue Mitteilung über das Kontaktformular"
  };

  function isKeyConfigured(k) {
    return k && k.indexOf("YOUR_WEB3FORMS_KEY") !== 0;
  }

  function getVal(form, name) {
    var el = form.querySelector("[name='" + name + "']");
    return el ? el.value.trim() : "";
  }

  /* ─────────────────────────── ONE FORM ─────────────────────────── */
  function setup(form) {
    var kind = form.getAttribute("data-mailform") || "contact";
    var root = form.closest("[data-form-root]") || document;

    var formState = root.querySelector("[data-state-form]");
    var successState = root.querySelector("[data-state-success]");
    var submitBtn = form.querySelector("[data-submit-btn]");
    var labelIdle = form.querySelector("[data-label-idle]");
    var labelSending = form.querySelector("[data-label-sending]");

    function setSending(on) {
      if (submitBtn) submitBtn.disabled = on;
      if (labelIdle) labelIdle.classList.toggle("hidden", on);
      if (labelSending) labelSending.classList.toggle("hidden", !on);
    }

    function showSuccess() {
      if (formState) formState.classList.add("hidden");
      if (successState) {
        successState.classList.remove("hidden");
        try { successState.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // honeypot: real users never fill this hidden field
      var trap = form.querySelector("[name='botcheck']");
      if (trap && trap.value) { showSuccess(); return; }

      if (typeof form.reportValidity === "function" && !form.reportValidity()) return;

      var data = {
        name: getVal(form, "name"),
        email: getVal(form, "email"),
        company: getVal(form, "company"),
        message: getVal(form, "message")
      };

      setSending(true);

      var requests = ACCESS_KEYS.filter(isKeyConfigured).map(function (key) {
        return fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: key,
            subject: SUBJECTS[kind] || SUBJECTS.contact,
            from_name: "WirthSim " + kind + " (" + (data.company || data.name || "-") + ")",
            name: data.name,
            email: data.email,
            company: data.company,
            message: data.message,
            botcheck: false
          })
        }).then(function (r) { return r.json(); });
      });

      if (requests.length === 0) {
        console.warn("[forms] No Web3Forms access key configured - mail not sent.");
        showSuccess();
        return;
      }
      Promise.allSettled(requests)
        .then(function (results) {
          results.forEach(function (res) {
            if (res.status === "rejected" || (res.value && res.value.success === false)) {
              console.warn("[forms] Web3Forms submission issue:", res.reason || res.value);
            }
          });
        })
        .finally(showSuccess);
    });
  }

  /* ─────────────────────────── INIT ─────────────────────────── */
  function init() {
    var forms = document.querySelectorAll("[data-mailform]");
    for (var i = 0; i < forms.length; i++) setup(forms[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
