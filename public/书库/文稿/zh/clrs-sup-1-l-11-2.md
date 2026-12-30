# 直接寻址表

原版第 110 页 · [English](../en/clrs-sup-1-l-11-2.md) · [目录](../目录.md)

[教材](clrs-11-1.md#b0)

<a id="b0"></a>

#### 情景

<a id="b1"></a>

- 维护一个动态集合。

<a id="b2"></a>

- 每个元素的键都取自全域 U = {0, 1, …, m − 1}，其中 m 不太大。

<a id="b3"></a>

- 任意两个元素的键都不相同。

<a id="b4"></a>

用直接寻址表，即数组 T\[0…m − 1\] 表示：

<a id="b5"></a>

- 每个槽（即位置）对应 U 中的一个键。

<a id="b6"></a>

- 若存在键为 k 的元素 x，则 T\[k\] 存有指向 x 的指针。

<a id="b7"></a>

- 否则，T\[k\] 为空，用 `NIL` 表示。

<a id="b8"></a>

![直接寻址表与记录](../../assets/supfig/c032-zh.svg)

<a id="b9"></a>

字典操作非常简单，每种操作都只需 O(1) 时间：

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
