# Java Streams: A First Guide

Java streams let you describe a sequence of operations on data, such as filtering values and transforming each remaining value. They are useful when a collection needs a readable processing pipeline.

## A small example

```java
import java.util.List;

List<String> names = List.of("Ava", "Ben", "Amir");

List<String> namesStartingWithA = names.stream()
    .filter(name -> name.startsWith("A"))
    .toList();
```

The stream reads the names, keeps those beginning with `A`, and collects the results into a new list.

## The main parts

- A **source** provides values, often a collection such as a `List`.
- **Intermediate operations** such as `filter` and `map` describe transformations. They are lazy: they do not process values until a terminal operation runs.
- A **terminal operation** such as `toList`, `count`, or `forEach` produces a result or side effect and starts the pipeline.

Use a stream when the steps form a clear pipeline. A regular loop can be easier to understand when the logic has complicated branching or needs to update several pieces of state.
