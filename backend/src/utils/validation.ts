export function isValidValue(value: unknown, enumObj: Record<string, string>): boolean {
  return typeof value === 'string' && Object.values(enumObj).includes(value as any);
}
