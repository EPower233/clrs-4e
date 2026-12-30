# Direct-address tables

Source page 241 · [中文](../zh/clrs-sup-2-l-11-2.md) · [目录](../目录.md)

[Textbook](clrs-11-1.md#b0)

<a id="b0"></a>

#### Scenario

<a id="b1"></a>

- Maintain a dynamic set.

<a id="b2"></a>

- Each element has a key drawn from a universe U = {0, 1, …, m − 1} where m isn’t too large.

<a id="b3"></a>

- No two elements have the same key.

<a id="b4"></a>

Represent by a <strong><em>direct-address table</em></strong>, or array, T\[0…m − 1\]:

<a id="b5"></a>

- Each <strong><em>slot</em></strong>, or position, corresponds to a key in U.

<a id="b6"></a>

- If there’s an element x with key k, then T\[k\] contains a pointer to x.

<a id="b7"></a>

- Otherwise, T\[k\] is empty, represented by `NIL`.

<a id="b8"></a>

![Diagram from Direct-address tables](../../assets/supfig/c032.svg)

<a id="b9"></a>

Dictionary operations are trivial and take O(1) time each:

<a id="b10"></a>

```
DIRECT-ADDRESS-SEARCH(T, k)
  return T[k]
```

<a id="b11"></a>

```
DIRECT-ADDRESS-INSERT(T, x)
  T[x.key] = x
```

<a id="b12"></a>

```
DIRECT-ADDRESS-DELETE(T, x)
  T[x.key] = NIL
```
