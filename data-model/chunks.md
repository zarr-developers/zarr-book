# 10 · Chunks

> **Status:** stub — but the interactive below is real and is the chapter's centerpiece.

A chunk is a rectangular block of an array, stored as its own entry in the store. Chunking is what lets Zarr handle arrays far larger than memory and read just the pieces you need. This is the concept newcomers find hardest to picture, so it gets the book's richest diagram.

## See it

Drag the sliders to change the array shape and chunk shape, then hover any chunk to see the **store key** it maps to. Notice that the chunk grid always covers the whole array — when the shape is not an exact multiple of the chunk shape, the edge chunks are partial.

<ChunkGrid :rows="6" :cols="8" array-name="temperature" />

## What this chapter will cover

- Why chunking exists: partial reads, parallelism, and compression boundaries.
- The **chunk grid**: how `ceil(shape / chunk_shape)` determines the number of chunks.
- The chunk **key** layout (`<array>/c/<i>/<j>/…`) — the heart of "Zarr is a protocol over keys."
- How chunk shape is a performance decision, with the trade-offs named explicitly.

<Quiz
  question="An array has shape (6, 8) and chunks of shape (3, 4). How many chunks are in the store?"
  :choices="['2', '4', '6', '48']"
  :answer="1"
  explanation="ceil(6/3) = 2 rows of chunks and ceil(8/4) = 2 columns of chunks, so 2 × 2 = 4 chunks." />

---

_Next: [Groups →](./groups)_
