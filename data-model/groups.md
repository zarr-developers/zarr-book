# 11 · Groups

> **Status:** stub.

A group is a container that maps names to arrays and to other groups, giving Zarr a hierarchy. This chapter shows how the tree is just more keys.

## What this chapter will cover

- Groups as nodes in a tree; arrays as leaves.
- How the hierarchy maps onto the store: nested names become key prefixes.
- Group **metadata** and attributes, and how a reader walks the tree.
- A worked picture: a root group with two arrays and a sub-group, shown both as a tree and as the keys it produces.

---

_Next: [Codecs →](./codecs)_
