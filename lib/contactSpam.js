const MARKUP_PATTERN =
  /<\/?[a-z!]|javascript\s*:|data\s*:\s*text\/html|on\w+\s*=/i;

const RESERVED_EMAIL_TLDS = new Set(["example", "test", "invalid", "localhost"]);
const RESERVED_EMAIL_HOSTS = new Set([
  "example.com",
  "example.org",
  "example.net",
]);

const MIN_FILL_MS = 2000;
const MAX_AGE_MS = 24 * 60 * 60 * 1000;
const CLOCK_SKEW_MS = 15 * 1000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_ATTEMPTS = 8;

const attempts = new Map();

export function containsDisallowedMarkup(value) {
  return MARKUP_PATTERN.test(String(value || ""));
}

export function containsLineBreak(value) {
  return /[\r\n]/.test(String(value || ""));
}

export function isReservedEmail(value) {
  const domain = String(value || "")
    .trim()
    .toLowerCase()
    .split("@")[1]
    ?.replace(/\.$/, "");

  if (!domain) {
    return false;
  }

  const tld = domain.split(".").pop();

  return RESERVED_EMAIL_TLDS.has(tld) || RESERVED_EMAIL_HOSTS.has(domain);
}

export function getBotTrapReason(body, now = Date.now()) {
  if (String(body?.rs_leave_blank || "").trim()) {
    return "honeypot";
  }

  const loadedAt = Number(body?.formLoadedAt);

  if (!Number.isFinite(loadedAt)) {
    return "missing-timer";
  }

  const elapsed = now - loadedAt;

  if (elapsed > MAX_AGE_MS || elapsed < -CLOCK_SKEW_MS) {
    return "timer";
  }

  if (elapsed >= 0 && elapsed < MIN_FILL_MS) {
    return "too-fast";
  }

  return "";
}

export function isContactRateLimited(ip, now = Date.now()) {
  const key = String(ip || "Unknown");
  const recent = (attempts.get(key) || []).filter(
    (time) => now - time < RATE_WINDOW_MS,
  );

  if (recent.length >= RATE_MAX_ATTEMPTS) {
    attempts.set(key, recent);
    return true;
  }

  recent.push(now);
  attempts.set(key, recent);

  if (attempts.size > 2000) {
    attempts.clear();
    attempts.set(key, recent);
  }

  return false;
}

export function sanitizeClientIp(ip) {
  const value = String(ip || "").trim();

  if (/^[0-9a-fA-F:.]+$/.test(value)) {
    return value;
  }

  return "Unknown";
}
