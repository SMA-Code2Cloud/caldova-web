type JsonObject = Record<string, unknown>;

export const basePreferences = {
  notifications: { sms: true, email: true },
  delivery: { handoff: "curbside", utensils: false },
  favorites: { city: "Seattle" }
};

export function mergePreferences(target: JsonObject, input: JsonObject): JsonObject {
  for (const key of Object.keys(input)) {
    const value = input[key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const current = target[key];
      target[key] = mergePreferences(
        current && typeof current === "object" && !Array.isArray(current) ? (current as JsonObject) : {},
        value as JsonObject
      );
    } else {
      target[key] = value;
    }
  }
  return target;
}

export function preferencesForRequest(input: JsonObject) {
  return mergePreferences({ ...basePreferences }, input);
}
