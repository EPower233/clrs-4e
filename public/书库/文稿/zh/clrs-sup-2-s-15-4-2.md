# 练习 15.4-2 解答

原版第 410 页 · [English](../en/clrs-sup-2-s-15-4-2.md) · [目录](../目录.md)

[原题](clrs-15-4.md#b46)

<a id="b0"></a>

令 k = 2，考虑在三个块之间循环的请求序列 b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, …。下表列出了每次请求后分别采用 LRU 策略和最晚再次访问策略的缓存状态，缓存未命中均用 X 标记。对于 LRU 缓存，最久未使用的块列在最近使用的块上方。对于采用最晚再次访问策略的缓存，编号较小的块列在编号较大的块上方。

<a id="b1"></a>

| 请求 | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | … |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LRU | b<sub>1</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | … |
|   |   | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | … |
|   | X | X | X | X | X | X | X | X | X | X | X | X | … |
| 最晚再次访问 | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>2</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>2</sub> | … |
|   |   | b<sub>2</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>2</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | … |
|   | X | X | X |   | X |   | X |   | X |   | X |   | … |

<a id="b2"></a>

在填满缓存所必需的几次强制未命中之后，LRU 缓存仍然每次请求都未命中，而采用最晚再次访问策略的缓存每隔一次请求才会未命中一次。
