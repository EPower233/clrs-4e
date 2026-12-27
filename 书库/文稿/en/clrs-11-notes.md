# Chapter notes

原版第 416–417 页 · [中文](../zh/clrs-11-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The books by Knuth [\[261\]](clrs-bibliography-251.md#b10) and Gonnet and Baeza-Yates [\[193\]](clrs-bibliography-151.md#b42) are excellent references for the analysis of hashing algorithms. Knuth credits H. P. Luhn (1953) for inventing hash tables, along with the chaining method for resolving collisions. At about the same time, G. M. Amdahl originated the idea of open addressing. The notion of a random oracle was introduced by Bellare et al. [\[43\]](clrs-bibliography.md#b42). Carter and Wegman [\[80\]](clrs-bibliography-51.md#b29) introduced the notion of universal families of hash functions in 1979.

<a id="b1"></a>

Dietzfelbinger et al. [\[113\]](clrs-bibliography-101.md#b12) invented the multiply-shift hash function and gave a proof of [Theorem 11.5](clrs-11-3.md#b85). Thorup [\[437\]](clrs-bibliography-401.md#b36) provides extensions and additional analysis. Thorup [\[438\]](clrs-bibliography-401.md#b37) gives a simple proof that linear probing with 5-independent hashing takes constant expected time per operation. Thorup also describes the method for deletion in a hash table using linear probing.

<a id="b2"></a>

Fredman, Komlós, and Szemerédi [\[154\]](clrs-bibliography-151.md#b3) developed a perfect hashing scheme for static sets—“perfect” because all collisions are avoided. An extension of their method to dynamic sets, handling insertions and deletions in amortized expected time <em>O</em>(1), has been given by Dietzfelbinger et al. [\[114\]](clrs-bibliography-101.md#b13).

<a id="b3"></a>

The wee hash function is based on the RC6 encryption algorithm [\[379\]](clrs-bibliography-351.md#b28). Leiserson et al. [\[292\]](clrs-bibliography-251.md#b41) propose an “RC6MIX” function that is essentially the same as the wee hash function. They give experimental evidence that it has good randomness, and they also give a “DOTMIX” function for dealing with variable-length inputs. Bellare et al. [\[42\]](clrs-bibliography.md#b41) provide an analysis of the security of the cipher-block-chaining message authentication code. This analysis implies that the wee hash function has the desired pseudorandomness properties.

<a id="b4"></a>

> [<sup>1</sup>](../../original/0.pdf#page=372) The definition of “average-case” requires care—are we assuming an input distribution over the keys, or are we randomizing the choice of hash function itself? We’ll consider both approaches, but with an emphasis on the use of a randomly chosen hash function.

<a id="b5"></a>

> [<sup>2</sup>](../../original/0.pdf#page=387) In the literature, a (<em>c</em>/<em>m</em>)-universal hash function is sometimes called <em>c</em>-universal or <em>c</em>-approximately universal. We’ll stick with the notation (<em>c</em>/<em>m</em>)-universal.
