# Solution to Exercise 15.4-2

Source page 230 · [中文](../zh/clrs-sup-3-s-15-4-2.md) · [目录](../目录.md)

[Question](clrs-15-4.md#b46)

<a id="b0"></a>

Let k = 2, and consider a request sequence that cycles among three blocks: b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, …. Here are the states of caches that use LRU and furthest-in-future after each request, with each cache miss marked with an X. For the LRU cache, the least recently used block is listed above the most recently used block. For the furthest-in-future cache, the lower-numbered block is listed above the higher-numbered block.

<a id="b1"></a>

| request | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | … |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LRU | b<sub>1</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | … |
|   |   | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>3</sub> | … |
|   | X | X | X | X | X | X | X | X | X | X | X | X | … |
| furthest-in-future | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>2</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>1</sub> | b<sub>2</sub> | b<sub>2</sub> | … |
|   |   | b<sub>2</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>2</sub> | b<sub>2</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | b<sub>3</sub> | … |
|   | X | X | X |   | X |   | X |   | X |   | X |   | … |

<a id="b2"></a>

After the compulsory misses to fill the cache, the LRU cache continues to have a cache miss upon every request, but the furthest-in-future cache has cache misses only on alternate requests.
