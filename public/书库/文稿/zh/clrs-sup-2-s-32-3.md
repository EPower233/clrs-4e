# 思考题 32-3 解答

原版第 715–717 页 · [English](../en/clrs-sup-2-s-32-3.md) · [目录](../目录.md)

[原题](clrs-32-problems.md#b40)

<a id="b0"></a>

a. 再来看 T′ 排好序的所有循环移位。以 T′ = `rutabaga$` 为例，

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

注意，除了等于 T′ 的那一行（因此以 `$` 结尾）外，每一行的首字符在 T′ 中都紧接在该行的末字符之后。现在，在 T′ 排好序的各个循环移位中，删去 `$` 后面的所有内容。在本例中得到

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

各行就是按字典序排列的 T′ 的后缀。现在取 T′ 的后缀数组，本例中为 ⟨9, 8, 4, 6, 5, 7, 1, 3, 2⟩。由于排好序的各个完整行的最后一列字符紧挨在第一列字符之前（上述例外除外），当 SA\[i\] &gt; 1 时，T′\[SA\[i − 1\]\] 就给出 BWT 的第 i 个字符。若 SA\[i\] = 1，则 T′ 的“前一个”字符为 `$`，因此当 SA\[i\] = 1 时，BWT 的第 i 个字符为 `$`。

<a id="b5"></a><a id="b6"></a>

在本例中，BWT 的各字符依次为 T′\[8\] = `a`、T′\[7\] = `g`、T′\[3\] = `t`、T′\[5\] = `b`、T′\[4\] = `a`、T′\[6\] = `a`、`$`、T′\[2\] = `u`、T′\[1\] = `r`。

<a id="b7"></a>

因此，由 T′ 的后缀数组在 Θ(n) 时间内算出 BWT 很简单。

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
