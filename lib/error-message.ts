/**
 * Extracts a human-readable error message from Error instances as well as
 * plain objects returned by Supabase (PostgrestError, StorageError, etc.),
 * which are not always `instanceof Error`.
 */
export function getErrorMessage(err: unknown, fallback: string): string {
  if (!err) return fallback;

  if (typeof err === "string" && err.trim()) {
    return err;
  }

  if (err instanceof Error && err.message) {
    return err.message;
  }

  if (typeof err === "object") {
    const record = err as Record<string, unknown>;
    const message =
      typeof record.message === "string" ? record.message.trim() : "";
    const code = typeof record.code === "string" ? record.code.trim() : "";
    const hint = typeof record.hint === "string" ? record.hint.trim() : "";

    if (message) {
      const parts = [code ? `[${code}] ${message}` : message];
      if (hint) parts.push(`Hint: ${hint}`);
      return parts.join(" — ");
    }
  }

  return fallback;
}
