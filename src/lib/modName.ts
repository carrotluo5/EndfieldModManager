const PRESERVED_FORM_MARKER_RE =
  /(?:重建版|修复版|重制版|完整版|精简版|正式版|测试版|特别版|限定版|典藏版|优化版)/i;

const EXACT_FORM_TOKEN_RE =
  /^(?:full|fix|fixed|rebuild|remake|remastered|v\d+(?:\.\d+)*(?:fix|full|[a-z])?|\d+\.\d+(?:\.\d+)*(?:fix|full|[a-z])?)$/i;

const USAGE_OR_SWITCH_HINT_RE = /(?:内附|使用说明|说明|切换|按键|热键|快捷键)/i;

const MODIFIER_OR_KEY_HINT_RE =
  /(?:ctrl|alt|shift|home|end|pgup|pgdn|tab|backspace|space|enter|esc|ins|del|capslock|numpad|f\d{1,2})/i;

const KEYCAP_OR_SYMBOL_ONLY_RE =
  /^[上下左右←↑→↓0-9a-zA-Z+\-~_=[\]【】;；:：'’‘"“”.,。，、·!?！？\\＼／<>＜＞@#$%^&*|\s]+$/u;

function isHotkeyOrHintParen(inner: string): boolean {
  const cleaned = inner.trim();
  if (!cleaned) return true;
  if (PRESERVED_FORM_MARKER_RE.test(cleaned)) return false;
  if (EXACT_FORM_TOKEN_RE.test(cleaned)) return false;
  if (USAGE_OR_SWITCH_HINT_RE.test(cleaned)) return true;
  if (MODIFIER_OR_KEY_HINT_RE.test(cleaned)) return true;
  if (KEYCAP_OR_SYMBOL_ONLY_RE.test(cleaned)) return true;
  return false;
}

/**
 * Formats a raw Mod name for display by removing `DISABLED_`, author credits (`by` / `og`),
 * and hotkey/usage hint parentheses while preserving version numbers and form markers
 * such as `重建版`, `修复版`, `full`, `fix`, and `rebuild`.
 */
export function formatModDisplayName(rawName: string): string {
  const withoutDisabled = String(rawName ?? "").trim().replace(/^DISABLED_/i, "");
  if (!withoutDisabled) return "";

  let text = withoutDisabled;

  for (let pass = 0; pass < 2; pass += 1) {
    text = text.replace(/(?:\s+|(?<=[)）\]】]))(?:by|og)\s+.+$/i, "").trim();
    text = text.replace(/(?<=\d)\s*(?:ctrl|alt|shift)\s*\+[^()（）]*[)）]/gi, "");
    text = text.replace(/[(（]([^()（）]*)[)）]/g, (full, inner: string) =>
      isHotkeyOrHintParen(inner) ? "" : full
    );
    text = text.replace(/\s+/g, " ").trim();
  }

  text = text
    .replace(/(?<![a-zA-Z0-9])(v\d+(?:\.\d+)*(?:fix|full|[a-z])?)$/i, " $1")
    .replace(/(?<![a-zA-Z0-9.])(\d+\.\d+(?:\.\d+)*(?:fix|full|[a-z])?)$/i, " v$1")
    .replace(/\s+/g, " ")
    .trim();

  return text || withoutDisabled;
}
