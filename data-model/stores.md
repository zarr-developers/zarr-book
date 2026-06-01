# 13 · Stores

> **Status:** stub.

A store is the key → bytes backend that actually holds the data. This chapter shows that the model from chapters 9–12 is independent of *where* the bytes live.

## What this chapter will cover

- The store abstraction: get, set, list, delete over string keys.
- **Backend independence**: the same array works on a local directory, in memory, in a zip, or in a cloud bucket — only the store changes.
- What this buys you, and the performance characteristics that differ between backends (latency, listing cost).
- A pointer to [`zarr-intro`](https://github.com/developmentseed/zarr-intro), where you can watch keys appear in a real store as you write data.

---

_Next: [How a read flows →](./how-a-read-flows)_
