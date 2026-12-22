# Caching Basics

A cache keeps a copy of data so later requests can be served more quickly or with fewer calls to a slower source, such as a database or remote service.

## A simple flow

1. Look for the requested value in the cache.
2. If it is present, return it.
3. If it is missing, load it from the source, store a copy, and return it.

This is often called a cache-aside pattern. It is straightforward, but the application must decide how long cached data stays valid and what happens when the source changes.

## Questions to answer

- **Expiration:** How long can a cached value be reused?
- **Invalidation:** How will updates remove or refresh old values?
- **Capacity:** What happens when the cache fills up?
- **Consistency:** Is slightly stale data acceptable for this use case?

A cache can reduce repeated work, but it adds another place where data can be out of date. Start by identifying a slow, frequently repeated read and decide how fresh its results need to be.
