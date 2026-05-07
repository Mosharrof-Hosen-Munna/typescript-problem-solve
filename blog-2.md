# Generics in TypeScript (Simple Explanation)

## What are Generics?

Generics let you write reusable code that works with different types while still keeping type safety.

---

## Example Function

```typescript
function identity<T>(value: T): T {
  return value;
}
```

---

## Usage

```typescript
identity<string>("Hello");
identity<number>(100);
```

TypeScript automatically knows the correct type in each case.

---

## Simple Array Example

```typescript
function getFirst<T>(arr: T[]): T {
  return arr[0];
}
```

```typescript
getFirst([1, 2, 3]);        // number
getFirst(["a", "b"]);       // string
```

---

## Conclusion

Generics make functions reusable for many types without losing type safety.