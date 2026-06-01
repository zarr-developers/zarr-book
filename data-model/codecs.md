# 12 · Codecs

> **Status:** stub. Second-richest interactive belongs here (the encode pipeline).

A codec transforms a chunk's data on its way to and from bytes. Codecs are how Zarr compresses, filters, and shards. This chapter unpacks the pipeline, keeping the distinction between *dtype* (chapter 9) and *codec* explicit.

## What this chapter will cover

- The **codec pipeline**: array → (filters) → (compression) → bytes, and the exact reverse on read.
- The three roles: array-to-array (filters), array-to-bytes (the serializer), bytes-to-bytes (compression).
- **Sharding** as a codec: packing many chunks into one stored object, and why that is a storage concern, not a new chunking concept.
- A planned interactive: toggle codecs on a sample chunk and watch the byte size and layout change.

---

_Next: [Stores →](./stores)_
