# Solution to Exercise 11.2-4

Source pages 262–263 · [中文](../zh/clrs-sup-2-s-11-2-4.md) · [目录](../目录.md)

[Question](clrs-11-2.md#b58)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

The flag in each slot will indicate whether the slot is free.

<a id="b2"></a>

- A free slot is in the free list, a doubly linked list of all free slots in the table. The slot thus contains two pointers.

<a id="b3"></a>

- A used slot contains an element and a pointer (possibly `NIL`) to the next element that hashes to this slot. (Of course, that pointer points to another slot in the table.)

<a id="b4"></a>

### Operations

<a id="b5"></a>

- <strong><em>Insertion:</em></strong>

<a id="b6"></a>

- If the element hashes to a free slot, just remove the slot from the free list and store the element there (with a `NIL` pointer). The free list must be doubly linked in order for this deletion to run in O(1) time.

<a id="b7"></a>

- If the element hashes to a used slot j, check whether the element x already there “belongs” there (its key also hashes to slot j).

<a id="b8"></a>

- If so, add the new element to the chain of elements in this slot. To do so, allocate a free slot (e.g., take the head of the free list) for the new element and put this new slot at the head of the list pointed to by the hashed-to slot (j).

<a id="b9"></a>

- If not, x is part of another slot’s chain. Move it to a new slot by allocating one from the free list, copying the old slot’s (j’s) contents (element x and pointer) to the new slot, and updating the pointer in the slot that pointed to j to point to the new slot. Then insert the new element in the now-empty slot as usual. To update the pointer to j, it is necessary to find it by searching the chain of elements starting in the slot x hashes to.

<a id="b10"></a>

- <strong><em>Deletion:</em></strong> Let j be the slot the element x to be deleted hashes to.

<a id="b11"></a>

- If x is the only element in j (j doesn’t point to any other entries), just free the slot, returning it to the head of the free list.

<a id="b12"></a>

- If x is in j but there’s a pointer to a chain of other elements, move the first pointed-to entry to slot j and free the slot it was in.

<a id="b13"></a>

- If x is found by following a pointer from j, just free x’s slot and splice it out of the chain (i.e., update the slot that pointed to x to point to x’s successor).

<a id="b14"></a>

- <strong><em>Searching:</em></strong> Check the slot the key hashes to, and if that is not the desired element, follow the chain of pointers from the slot.

<a id="b15"></a>

All the operations take expected O(1) times for the same reason they do with the version in the book: The expected time to search the chains is O(1 + α) regardless of where the chains are stored, and the fact that all the elements are stored in the table means that α ≤ 1. If the free list were singly linked, then operations that involved removing an arbitrary slot from the free list would not run in O(1) time.
