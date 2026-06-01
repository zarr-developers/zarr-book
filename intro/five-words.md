# 2 · The five words people confuse

Almost every tangle a newcomer gets into with Zarr comes down to five words that get used as if they were interchangeable. They are not. Once you can keep them apart, a great deal of the surrounding conversation (the mailing-list threads, the issue trackers, the meeting jargon) clicks into place. So we're going to define them once, carefully, and then lean on these definitions for the rest of the book.

The five words are **spec**, **implementation**, **store**, **data**, and **convention**.

## The five words

| Word | What it is | What it is **not** |
| --- | --- | --- |
| **Spec** | The written specification of the data model and how it maps to keys. | A library, or a file. |
| **Implementation** | A library that reads and writes data following the spec (for example, zarr-python). | The spec itself. |
| **Store** | The backend where the keys actually live: a local directory, memory, a ZIP, a cloud bucket. | The data model. |
| **Data** | The actual array and its metadata, encoded as key → bytes entries. | The store that holds it. |
| **Convention** | A community agreement layered _on top of_ the spec for a particular domain (for example, GeoZarr). | Part of the core spec. |

Read that table twice. The pairs in the right-hand column are exactly the confusions you'll hear in the wild: someone says "the Zarr spec" when they mean "zarr-python," or "a Zarr file" when they mean "the keys in some store."

## One sentence to keep close

If you remember nothing else from this chapter, remember this:

> The **spec** defines the **data model** (arrays, groups, codecs) and how it maps to **keys**. An **implementation** gives you an API over that model. A **store** is where the keys live.

Every chapter that follows is really an expansion of one clause of that sentence. Part I walks the spec, who maintains it, and the implementations and conventions built around it. Part II walks the data model and the keys. When a later chapter starts to feel abstract, come back here — the sentence is the thread that ties it all together.

## Check your understanding

You'll find a short quiz like this at the end of many chapters. There's no penalty for getting one wrong; the point is to catch a fuzzy idea while it's still cheap to fix.

<Quiz
  question="A colleague says &quot;I opened the Zarr file in Python.&quot; Which two words are being conflated?"
  :choices="[
    'Spec and implementation',
    'Data (the keys) and store (where they live); there is no single &quot;file&quot;',
    'Convention and implementation',
  ]"
  :answer="1"
  explanation="Zarr data is a set of key → bytes entries held by a store; it is rarely a single file. The store could be a directory, a ZIP, memory, or a cloud bucket." />

---

_Next: [The spec & its versions →](../ecosystem/spec-and-versions)_
