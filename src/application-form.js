/**
 * Shared Form Handler for CODEFEST PARBHANI 2026 Application Pages (/speakers & /sponsors).
 * Handles mobile menu drawer, field-level validation (including 10-digit Indian phone numbers),
 * Formspree submission with loading spinner, and ticket-style confirmation state + WhatsApp fallback.
 */

// Primary Formspree endpoint (emails notifications + stores dashboard backup)
const APPLICATION_ENDPOINT = 'https://formspree.io/f/xzeggwyd';
// Google Apps Script Web App URL routing /speakers and /sponsors into separate Google Sheets
const GOOGLE_SHEETS_WEBAPP_URL =
  'https://script.google.com/macros/s/AKfycbzZtOP5fPJgRs3nUWz-3c4DDQe3bzU3QqZDIfWj0-j8kF2SYvuDhCw2FwBf-Xv8T_KL/exec';
const SHEET_WEBHOOKS = {
  speakers: GOOGLE_SHEETS_WEBAPP_URL,
  sponsors: GOOGLE_SHEETS_WEBAPP_URL,
};
const WHATSAPP_NUMBER = '918788740090';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/** Normalize an Indian mobile input by stripping formatting, leading 0, or +91/91 prefix. */
function normalizeIndianPhone(raw) {
  const digits = String(raw || '').replace(/[\s\-().+]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

/** Validate and normalize an optional URL string; returns { valid, normalized }. */
function validateOptionalUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return { valid: true, normalized: '' };
  if (/\s/.test(trimmed)) return { valid: false, normalized: trimmed };
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    const hasDot = parsed.hostname.includes('.') && !parsed.hostname.endsWith('.');
    return { valid: hasDot && (parsed.protocol === 'http:' || parsed.protocol === 'https:'), normalized: parsed.href };
  } catch {
    return { valid: false, normalized: trimmed };
  }
}

/** Toggle field-level error message and visual ring state. */
function setFieldError(form, name, message) {
  const input = form.querySelector(`[name="${name}"]`);
  const errorEl = form.querySelector(`[data-error-for="${name}"]`);
  const checkboxWrap = form.querySelector(`[data-checkbox-group="${name}"]`);

  if (message) {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('border-devred', 'bg-red-50/40');
      input.classList.remove('border-slate-200');
    }
    if (checkboxWrap) {
      checkboxWrap.classList.add('ring-2', 'ring-devred/40', 'border-devred');
    }
    return false;
  }

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }
  if (input) {
    input.removeAttribute('aria-invalid');
    input.classList.remove('border-devred', 'bg-red-50/40');
    input.classList.add('border-slate-200');
  }
  if (checkboxWrap) {
    checkboxWrap.classList.remove('ring-2', 'ring-devred/40', 'border-devred');
  }
  return true;
}

/** Validate a single field rule against the current form DOM values. */
function validateRule(form, rule) {
  if (rule.type === 'checkbox-group') {
    const checked = Array.from(form.querySelectorAll(`input[name="${rule.name}"]:checked`));
    if (rule.required && checked.length === 0) {
      return { valid: setFieldError(form, rule.name, rule.message || 'Please select at least one option.'), value: [] };
    }
    setFieldError(form, rule.name, '');
    return { valid: true, value: checked.map((el) => el.value) };
  }

  if (rule.type === 'radio') {
    const selected = form.querySelector(`input[name="${rule.name}"]:checked`);
    return { valid: true, value: selected ? selected.value : 'Not specified' };
  }

  const input = form.querySelector(`[name="${rule.name}"]`);
  const raw = input ? input.value.trim() : '';

  if (rule.required && !raw) {
    return { valid: setFieldError(form, rule.name, rule.message || 'This field is required.'), value: raw };
  }

  if (rule.type === 'email' && raw && !EMAIL_REGEX.test(raw)) {
    return { valid: setFieldError(form, rule.name, 'Please enter a valid email address.'), value: raw };
  }

  if (rule.type === 'phone') {
    const digits = normalizeIndianPhone(raw);
    if (!INDIAN_MOBILE_REGEX.test(digits)) {
      return {
        valid: setFieldError(form, rule.name, 'Enter a valid 10-digit Indian mobile number (starts with 6–9).'),
        value: raw,
      };
    }
    setFieldError(form, rule.name, '');
    return { valid: true, value: `+91 ${digits}` };
  }

  if (rule.type === 'url') {
    const res = validateOptionalUrl(raw);
    if (!res.valid) {
      return {
        valid: setFieldError(form, rule.name, 'Please enter a valid URL (e.g. https://linkedin.com/in/username).'),
        value: raw,
      };
    }
    setFieldError(form, rule.name, '');
    return { valid: true, value: res.normalized };
  }

  if (rule.minLength && raw && raw.length < rule.minLength) {
    return {
      valid: setFieldError(form, rule.name, `Please write at least ${rule.minLength} characters.`),
      value: raw,
    };
  }

  setFieldError(form, rule.name, '');
  return { valid: true, value: raw };
}

/** Initialize responsive mobile navigation drawer on application subpages. */
export function initSubpageNav() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!mobileMenuBtn || !mobileMenu) return;

  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Bind client-side validation, Formspree POST submission, loading state,
 * and ticket-style confirmation card UI for a given form config.
 */
export function initApplicationForm(config) {
  const form = document.getElementById(config.formId);
  const formCard = document.getElementById(config.formCardId);
  const confirmationCard = document.getElementById(config.confirmationCardId);
  const submitBtn = document.getElementById(config.submitBtnId);
  const submitLabel = document.getElementById(config.submitLabelId);
  const submitSpinner = document.getElementById(config.submitSpinnerId);
  const submitArrow = document.getElementById(config.submitArrowId);
  const serverErrorBox = document.getElementById(config.serverErrorId);
  const serverErrorWhatsApp = document.getElementById(config.serverErrorWhatsAppId);

  if (!form || !formCard || !confirmationCard) return;

  const setSubmitting = (loading) => {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('opacity-80', loading);
    submitBtn.classList.toggle('cursor-not-allowed', loading);
    if (submitSpinner) submitSpinner.classList.toggle('hidden', !loading);
    if (submitArrow) submitArrow.classList.toggle('hidden', loading);
    if (submitLabel) submitLabel.textContent = loading ? 'Submitting Application...' : config.submitIdleText;
  };

  // Live error clearing when user corrects input
  config.rules.forEach((rule) => {
    const targets = form.querySelectorAll(`[name="${rule.name}"]`);
    targets.forEach((target) => {
      const evt = target.tagName === 'SELECT' || target.type === 'checkbox' || target.type === 'radio' ? 'change' : 'input';
      target.addEventListener(evt, () => {
        if (target.getAttribute('aria-invalid') === 'true' || rule.type === 'checkbox-group') {
          validateRule(form, rule);
        }
      });
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    serverErrorBox?.classList.add('hidden');

    const payload = {};
    let firstInvalidTarget = null;

    for (const rule of config.rules) {
      const result = validateRule(form, rule);
      if (!result.valid && !firstInvalidTarget) {
        firstInvalidTarget =
          form.querySelector(`[name="${rule.name}"]`) ||
          form.querySelector(`[data-checkbox-group="${rule.name}"]`);
      }
      payload[rule.name] = Array.isArray(result.value) ? result.value.join(', ') : result.value;
    }

    if (firstInvalidTarget) {
      firstInvalidTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof firstInvalidTarget.focus === 'function') firstInvalidTarget.focus({ preventScroll: true });
      return;
    }

    const refCode = `${config.refPrefix}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const applicantName = config.getApplicantName(payload);
    const secondarySummary = config.getSecondarySummary(payload);
    const waText = `Hi CodeFest Parbhani Team! I just submitted my ${config.formTypeLabel} (${refCode}) on the website.\nName: ${applicantName}\n${config.waDetailLabel}: ${secondarySummary}`;
    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

    if (serverErrorWhatsApp) serverErrorWhatsApp.href = waHref;

    const submissionBody = {
      _subject: `[CodeFest Parbhani 2026] New ${config.formTypeLabel} — ${applicantName}`,
      formType: config.formTypeLabel,
      sheetTarget: config.sheetKey || 'general',
      referenceId: refCode,
      submittedAt: new Date().toISOString(),
      ...payload,
    };

    const sheetUrl = config.sheetKey ? SHEET_WEBHOOKS[config.sheetKey] : '';
    const requests = [
      fetch(APPLICATION_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(submissionBody),
      }).then((res) => {
        if (!res.ok) throw new Error(`Formspree error: ${res.status}`);
        return res;
      }),
    ];

    if (sheetUrl) {
      const sheetBody = {
        ...submissionBody,
        // Escape leading + / = / - so Google Sheets stores phone numbers as plain text instead of a formula (#ERROR!)
        phone: submissionBody.phone && /^[+=-]/.test(submissionBody.phone)
          ? `'${submissionBody.phone}`
          : submissionBody.phone,
      };
      requests.push(
        fetch(sheetUrl, {
          method: 'POST',
          // text/plain avoids CORS preflight on Google Apps Script Web App endpoints
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(sheetBody),
        }).then((res) => {
          if (!res.ok) throw new Error(`Sheet webhook error: ${res.status}`);
          return res;
        })
      );
    }

    setSubmitting(true);
    try {
      const results = await Promise.allSettled(requests);
      const anySucceeded = results.some((r) => r.status === 'fulfilled');
      if (!anySucceeded) {
        throw new Error('All submission targets failed');
      }

      // Populate ticket-style confirmation stub
      const refEl = document.getElementById('confirmRefCode');
      const nameEl = document.getElementById('confirmApplicantName');
      const metaEl = document.getElementById('confirmSecondaryDetail');
      const typeEl = document.getElementById('confirmFormType');
      const waBtn = document.getElementById('confirmWhatsAppBtn');

      if (refEl) refEl.textContent = refCode;
      if (nameEl) nameEl.textContent = applicantName;
      if (metaEl) metaEl.textContent = secondarySummary;
      if (typeEl) typeEl.textContent = config.formTypeLabel.toUpperCase();
      if (waBtn) waBtn.href = waHref;

      formCard.classList.add('hidden');
      confirmationCard.classList.remove('hidden');
      confirmationCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      serverErrorBox?.classList.remove('hidden');
      serverErrorBox?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } finally {
      setSubmitting(false);
    }
  });

  document.getElementById(config.resetBtnId)?.addEventListener('click', () => {
    form.reset();
    config.rules.forEach((rule) => setFieldError(form, rule.name, ''));
    serverErrorBox?.classList.add('hidden');
    confirmationCard.classList.add('hidden');
    formCard.classList.remove('hidden');
    formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
