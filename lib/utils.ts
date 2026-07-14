type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | { [key: string]: unknown };

function clsx(inputs: ClassValue[]) {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input));
      continue;
    }

    if (Array.isArray(input)) {
      const inner = clsx(input);
      if (inner) classes.push(inner);
      continue;
    }

    if (typeof input === "object") {
      for (const key in input) {
        if ((input as Record<string, unknown>)[key]) {
          classes.push(key);
        }
      }
    }
  }

  return classes.join(" ");
}

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}