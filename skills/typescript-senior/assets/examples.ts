// Examples for typescript-senior skill

// ❌ Avoid any
function parse(input: any) {
  return input.value;
}

// ✅ Use unknown + narrowing
function parse(input: unknown): string {
  if (typeof input === 'object' && input !== null && 'value' in input) {
    const value = (input as { value: unknown }).value;
    if (typeof value === 'string') return value;
  }
  throw new Error('Invalid input');
}

// ❌ Magic value
if (status === 3) {
  // ...
}

// ✅ Named constant
const STATUS_COMPLETED = 3;
if (status === STATUS_COMPLETED) {
  // ...
}

// ❌ Nested conditionals
function process(user: User | null) {
  if (user) {
    if (user.active) {
      return user.name;
    }
  }
  return null;
}

// ✅ Early return
function process(user: User | null): string | null {
  if (!user) return null;
  if (!user.active) return null;
  return user.name;
}

// ❌ Swallowing error
async function load() {
  try {
    return await fetchData();
  } catch {
    return null;
  }
}

// ✅ Typed error
async function load(): Promise<Data> {
  try {
    return await fetchData();
  } catch (error) {
    throw new DataFetchError('Failed to load data', { cause: error });
  }
}
