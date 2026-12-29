# Solution to Problem 32-3

Source pages 404–406 · [中文](../zh/clrs-sup-3-s-32-3.md) · [目录](../目录.md)

[Question](clrs-32-problems.md#b40)

<a id="b0"></a>

<strong><em>a.</em></strong> Look again at the sorted cyclic rotations of T′. For the example of T′ = `rutabaga$`,

<a id="b1"></a>

```
$rutabaga
a$rutabag
abaga$rut
aga$rutab
baga$ruta
ga$rutaba
rutabaga$
tabaga$ru
utabaga$r
```

<a id="b2"></a>

Notice that the first character in each row follows the last character in that row within T′, except for the row that equals T′ (and therefore ends with `$`.) Now remove everything after `$` in the sorted cyclic rotations of T′. In our example, we get

<a id="b3"></a>

```
$
a$
abaga$
aga$
baga$
ga$
rutabaga$
tabaga$
utabaga$
```

<a id="b4"></a>

The rows are the suffixes of T′, sorted lexicographically. Now take the suffix array of T′, which in this example is ⟨9, 8, 4, 6, 5, 7, 1, 3, 2⟩. Since the character in the last column of the sorted full rows precedes the character in the first column (with that one exception), T′\[<em>SA</em>\[i − 1\]\] gives the ith character of the BWT when <em>SA</em>\[i\] &gt; 1. If <em>SA</em>\[i\] = 1, then the “preceding” character of T′ is `$`, and so the ith character of the BWT is `$` if <em>SA</em>\[i\] = 1.

<a id="b5"></a><a id="b6"></a>

In our example, the characters of the BWT are, in order, T′\[8\] = `a`, T′\[7\] = `g`, T′\[3\] = `t`, T′\[5\] = `b`, T′\[4\] = `a`, T′\[6\] = `a`, `$`, T′\[2\] = `u`, T′\[1\] = `r`.

<a id="b7"></a>

Thus it is simple to compute the BWT in Θ(n) time from the suffix array for T′.

<a id="b8"></a>

```
b. MAKE-RANK(bwt, n)
  let the alphabet have C characters, with ord values 0 to C − 1
  allocate array count[0 : C − 1] with an entry for each character in the alphabet
  for each character c in the alphabet
    count[ord(c)] = 0
  for i = 1 to n
    count[ord(bwt[i])] = count[ord(bwt[i])] + 1
  for i = 1 to C − 1
    count[i] = count[i] + count[i − 1]
  for i = C − 1 downto 1
    count[i] = count[i − 1]
  allocate array rank[1 : n]
  for i = 1 to n
    rank[i] = count[ord(bwt[i])] + 1
    count[ord(bwt[i])] = count[ord(bwt[i])] + 1
  return rank
```

<a id="b9"></a>

```
c. INVERSE-BWT(bwt, rank, n)
  use linear search to find the index i of $ in bwt
  inverse = ε
  for j = 1 to n
    prepend bwt[i] to inverse (i.e., inverse = bwt[i] concatenated with inverse)
    i = rank[i]
  return inverse
```
