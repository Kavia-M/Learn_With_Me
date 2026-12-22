# Bitwise and Logical Operators

Java has operators that work on individual bits and operators that work with Boolean values. Their symbols can look similar, but they express different operations.

## Logical operators

`&&` and `||` combine Boolean conditions. They short-circuit: Java skips the right side when the left side already determines the result.

```java
if (user != null && user.isActive()) {
    System.out.println("Active user");
}
```

If `user` is `null`, `user.isActive()` is not evaluated.

## Bitwise operators

`&`, `|`, and `^` operate on the bits of integer values. When used with Boolean values, `&` and `|` also combine the values, but they evaluate both sides.

```java
int flags = 0b0101;
int mask = 0b0001;
boolean firstFlagIsSet = (flags & mask) != 0;
```

For conditions, use `&&` and `||` when short-circuiting is wanted. Use bitwise operators for masks and other bit-level work, or when evaluating both Boolean operands is intentional.
