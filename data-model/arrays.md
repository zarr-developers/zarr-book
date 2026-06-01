# 9 · Arrays

> **Status:** stub. Start of Part II, the technical data model.

An array is the central object in Zarr: an N-dimensional grid of values with a fixed shape and data type. This chapter introduces it before we split it into chunks.

## What this chapter will cover

- **Shape**: the size of each dimension.
- **Data type (dtype)**: how each element is encoded as bytes — kept distinct from *codecs*, which come later.
- The array's **metadata document**: what an implementation reads to know how to interpret the bytes.
- The bridge to the next chapter: an array is logically one grid, but it is never stored as one blob — it is stored in chunks.

---

_Next: [Chunks →](./chunks)_
