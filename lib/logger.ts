type LogMeta = Record<string, unknown>;

function serialize(meta?: LogMeta) {
  if (!meta) return "";

  try {
    return ` ${JSON.stringify(meta)}`;
  } catch {
    return " [unserializable-meta]";
  }
}

export const logger = {
  info(message: string, meta?: LogMeta) {
    console.info(`[hermes] ${message}${serialize(meta)}`);
  },
  warn(message: string, meta?: LogMeta) {
    console.warn(`[hermes] ${message}${serialize(meta)}`);
  },
  error(message: string, meta?: LogMeta) {
    console.error(`[hermes] ${message}${serialize(meta)}`);
  }
};
