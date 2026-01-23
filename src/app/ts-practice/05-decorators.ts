/*

A decorator in TypeScript is a special function you can attach to:
A class
A method
A property
A parameter
It allows you to modify behavior or add metadata without changing the core logic.

*/

function LogMethod(
  target: unknown,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const original = descriptor.value;

  descriptor.value = function (...args: unknown[]) {
    console.log(`[LogMethod] ${propertyKey} called with`, args);
    const result = original.apply(this, args);
    console.log(`[LogMethod] ${propertyKey} returned`, result);
    return result;
  };

  return descriptor;
}

class Calculator {
  @LogMethod
  add(a: number, b: number) {
    return a + b;
  }
}

export function runDecoratorsDemo(): void {
  const c = new Calculator();
  console.log("sum:", c.add(2, 3));
}

/*

output : 
[LogMethod] add called with [2, 3]
[LogMethod] add returned 5
sum: 5

##......................................... | Key Takeaways |

Decorators wrap or modify behavior without changing method code directly.
descriptor.value allows you to replace a method safely.
apply(this, args) ensures the original this context is preserved.
Very useful for:
Logging
Caching
Authorization / permission checks
Metrics / timing

*/

