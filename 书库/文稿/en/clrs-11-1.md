# 11.1 Direct-address tables

Source pages 369–371 · [中文](../zh/clrs-11-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-11-2.md#b0) · [Manual](clrs-sup-2-l-11-2.md#b0)

参校 · 中文第 3 版 · 11.1 直接寻址表 · 第 156 页

<a id="b0"></a>

Direct addressing is a simple technique that works well when the universe <em>U</em> of keys is reasonably small. Suppose that an application needs a dynamic set in which each element has a distinct key drawn from the universe <em>U</em> = {0, 1, …, <em>m</em> − 1}, where <em>m</em> is not too large.

<a id="b1"></a>

To represent the dynamic set, you can use an array, or <strong><em>direct-address table</em></strong>, denoted by <em>T</em>\[0 : <em>m</em> − 1\], in which each position, or <strong><em>slot</em></strong>, corresponds to a key in the universe <em>U</em>. [Figure 11.1](clrs-11-1.md#b4) illustrates this approach. Slot <em>k</em> points to an element in the set with key <em>k</em>. If the set contains no element with key <em>k</em>, then <em>T</em>\[<em>k</em>\] = NIL.

<a id="b2"></a>

The dictionary operations [DIRECT-ADDRESS-SEARCH](clrs-11-1.md#b6), [DIRECT-ADDRESS-INSERT](clrs-11-1.md#b7), and [DIRECT-ADDRESS-DELETE](clrs-11-1.md#b8) are trivial to implement. Each takes only <em>O</em>(1) time.

<a id="b3"></a>

For some applications, the direct-address table itself can hold the elements in the dynamic set. That is, rather than storing an element’s key and satellite data in an object external to the direct-address table, with a pointer from a slot in the table to the object, save space by storing the object directly in the slot. To indicate an empty slot, use a special key. Then again, why store the key of the object at all? The index of the object <em>is</em> its key! Of course, then you’d need some way to tell whether slots are empty.

<a id="b4"></a>

![Figure 11.1 · Direct-address table](../../assets/art4/i6413-en.svg)

<a id="b5"></a>

<strong>[Figure 11.1](clrs-11-1.md#b4)</strong> How to implement a dynamic set by a direct-address table <em>T</em>. Each key in the universe <em>U</em> = {0, 1, …, 9} corresponds to an index into the table. The set <em>K</em> = {2, 3, 5, 8} of actual keys determines the slots in the table that contain pointers to elements. The other slots, in blue, contain NIL.

<a id="b6"></a>

```
DIRECT-ADDRESS-SEARCH(T, k)
1  return T[k]
```

<a id="b7"></a>

```
DIRECT-ADDRESS-INSERT(T, x)
1  T[x.key] = x
```

<a id="b8"></a>

```
DIRECT-ADDRESS-DELETE(T, x)
1  T[x.key] = NIL
```

<a id="b9"></a>

### Exercises

<a id="b10"></a>

<strong>11.1-1</strong> A dynamic set <em>S</em> is represented by a direct-address table <em>T</em> of length <em>m</em>. Describe a procedure that finds the maximum element of <em>S</em>. What is the worst-case performance of your procedure?

[Solution](clrs-sup-3-s-11-1-1.md#b0) · [Manual](clrs-sup-2-s-11-1-1.md#b0)

<a id="b11"></a>

<strong>11.1-2</strong> A <strong><em>bit vector</em></strong> is simply an array of bits (each either 0 or 1). A bit vector of length <em>m</em> takes much less space than an array of <em>m</em> pointers. Describe how to use a bit vector to represent a dynamic set of distinct elements drawn from the set {0, 1, …, <em>m</em> − 1} and with no satellite data. Dictionary operations should run in <em>O</em>(1) time.

[Solution](clrs-sup-3-s-11-1-2.md#b0) · [Manual](clrs-sup-2-s-11-1-2.md#b0)

<a id="b12"></a>

<strong>11.1-3</strong> Suggest how to implement a direct-address table in which the keys of stored elements do not need to be distinct and the elements can have satellite data. All three dictionary operations (INSERT, DELETE, and SEARCH) should run in <em>O</em>(1) time. (Don’t forget that DELETE takes as an argument a pointer to an object to be deleted, not a key.)

[Solution](clrs-sup-3-s-11-1-3.md#b0) · [Manual](clrs-sup-2-s-11-1-3.md#b0)

<a id="b13"></a>

<strong>★ 11.1-4</strong> Suppose that you want to implement a dictionary by using direct addressing on a <em>huge</em> array. That is, if the array size is <em>m</em> and the dictionary contains at most <em>n</em> elements at any one time, then <em>m</em> ≫ <em>n</em>. At the start, the array entries may contain garbage, and initializing the entire array is impractical because of its size. Describe a scheme for implementing a direct-address dictionary on a huge array. Each stored object should use <em>O</em>(1) space; the operations SEARCH, INSERT, and DELETE should take <em>O</em>(1) time each; and initializing the data structure should take <em>O</em>(1) time. (<em>Hint:</em> Use an additional array, treated somewhat like a stack whose size is the number of keys actually stored in the dictionary, to help determine whether a given entry in the huge array is valid or not.)

[Solution](clrs-sup-3-s-11-1-4.md#b0) · [Manual](clrs-sup-2-s-11-1-4.md#b0)
