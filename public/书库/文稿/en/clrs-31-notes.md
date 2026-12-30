# Chapter notes

Source pages 1231–1233 · [中文](../zh/clrs-31-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[260\]](clrs-bibliography-251.md#b9) contains a good discussion of algorithms for finding the greatest common divisor, as well as other basic number-theoretic algorithms. Dixon [\[121\]](clrs-bibliography-101.md#b20) gives an overview of factorization and primality testing. Bach [\[33\]](clrs-bibliography.md#b32), Riesel [\[378\]](clrs-bibliography-351.md#b27), and Bach and Shallit [\[34\]](clrs-bibliography.md#b33) provide overviews of the basics of computational number theory; Shoup [\[411\]](clrs-bibliography-401.md#b10) provides a more recent survey. The conference proceedings edited by Pomerance [\[362\]](clrs-bibliography-351.md#b11) contains several excellent survey articles.

<a id="b1"></a>

Knuth [\[260\]](clrs-bibliography-251.md#b9) discusses the origin of Euclid’s algorithm. It appears in Book 7, Propositions 1 and 2, of the Greek mathematician Euclid’s <em>Elements</em>, which was written around 300 B.C.E. Euclid’s description may have been derived from an algorithm due to Eudoxus around 375 B.C.E. Euclid’s algorithm may hold the honor of being the oldest nontrivial algorithm, rivaled only by an algorithm for multiplication known to the ancient Egyptians. Shallit [\[407\]](clrs-bibliography-401.md#b6) chronicles the history of the analysis of Euclid’s algorithm.

<a id="b2"></a>

Knuth attributes a special case of the Chinese remainder theorem ([Theorem 31.27](clrs-31-5.md#b2)) to the Chinese mathematician Sun-Tsŭ, who lived sometime between 200 B.C.E. and 200 C.E.—the date is quite uncertain. The same special case was given by the Greek mathematician Nichomachus around 100 C.E. It was generalized by Qin Jiushao in 1247. The Chinese remainder theorem was finally stated and proved in its full generality by L. Euler in 1734.

<a id="b3"></a>

The randomized primality-testing algorithm presented here is due to Miller [\[327\]](clrs-bibliography-301.md#b26) and Rabin [\[373\]](clrs-bibliography-351.md#b22) and is the fastest randomized primality-testing algorithm known, to within constant factors. The proof of [Theorem 31.40](clrs-31-8.md#b83) is a slight adaptation of one suggested by Bach [\[32\]](clrs-bibliography.md#b31). A proof of a stronger result for MILLER-RABIN was given by Monier \[332, 333\]. For many years primality-testing was the classic example of a problem where randomization appeared to be necessary to obtain an efficient (polynomial-time) algorithm. In 2002, however, Agrawal, Kayal, and Saxena [\[4\]](clrs-bibliography.md#b3) surprised everyone with their deterministic polynomial-time primality-testing algorithm. Until then, the fastest deterministic primality testing algorithm known, due to Cohen and Lenstra [\[97\]](clrs-bibliography-51.md#b46), ran in (lg <em>n</em>)<sup><em>O</em>(lglglg <em>n</em>)</sup> time on input <em>n</em>, which is just slightly superpolynomial. Nonetheless, for practical purposes, randomized primality-testing algorithms remain more efficient and are generally preferred.

<a id="b4"></a>

Beauchemin, Brassard, Crépeau, Goutier, and Pomerance [\[40\]](clrs-bibliography.md#b39) nicely discuss the problem of finding large “random” primes.

<a id="b5"></a>

The concept of a public-key cryptosystem is due to Diffie and Hellman [\[115\]](clrs-bibliography-101.md#b14). The RSA cryptosystem was proposed in 1977 by Rivest, Shamir, and Adleman [\[380\]](clrs-bibliography-351.md#b29). Since then, the field of cryptography has blossomed. Our understanding of the RSA cryptosystem has deepened, and modern implementations use significant refinements of the basic techniques presented here. In addition, many new techniques have been developed for proving cryptosystems to be secure. For example, Goldwasser and Micali [\[190\]](clrs-bibliography-151.md#b39) show that randomization can be an effective tool in the design of secure public-key encryption schemes. For signature schemes, Goldwasser, Micali, and Rivest [\[191\]](clrs-bibliography-151.md#b40) present a digital-signature scheme for which every conceivable type of forgery is provably as difficult as factoring. Katz and Lindell [\[253\]](clrs-bibliography-251.md#b2) provide an overview of modern cryptography.

<a id="b6"></a>

The best algorithms for factoring large numbers have a running time that grows roughly exponentially with the cube root of the length of the number <em>n</em> to be factored. The general number-field sieve factoring algorithm (as developed by Buhler, Lenstra, and Pomerance [\[77\]](clrs-bibliography-51.md#b26) as an extension of the ideas in the number-field sieve factoring algorithm by Pollard [\[360\]](clrs-bibliography-351.md#b9) and Lenstra et al. [\[295\]](clrs-bibliography-251.md#b44) and refined by Coppersmith [\[102\]](clrs-bibliography-101.md#b1) and others) is perhaps the most efficient such algorithm in general for large inputs. Although it is difficult to give a rigorous analysis of this algorithm, under reasonable assumptions we can derive a running-time estimate of <em>L</em>(1/3, <em>n</em>)<sup>1.902+<em>o</em>(1)</sup>, where L(α, n) = e<sup>(ln n)<sup>α</sup>(ln ln n)<sup>1−α</sup></sup>.

<a id="b7"></a>

The elliptic-curve method due to Lenstra [\[296\]](clrs-bibliography-251.md#b45) may be more effective for some inputs than the number-field sieve method, since it can find a small prime factor <em>p</em> quite quickly. With this method, the time to find <em>p</em> is estimated to be L(1/2, p)<sup>√2+o(1)</sup>.
