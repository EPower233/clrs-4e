# Problems

Source pages 413–416 · [中文](../zh/clrs-11-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>11-1 Longest-probe bound for hashing</em></strong>

[Solution](clrs-sup-3-s-11-1.md#b0) · [Manual](clrs-sup-2-s-11-1.md#b0)

<a id="b1"></a>

Suppose you are using an open-addressed hash table of size <em>m</em> to store <em>n</em> ≤ <em>m</em>/2 items.

<a id="b2"></a>

<strong><em>a.</em></strong> Assuming independent uniform permutation hashing, show that for <em>i</em> = 1, 2, …, <em>n</em>, the probability is at most 2<sup>−<em>p</em></sup> that the <em>i</em>th insertion requires strictly more than <em>p</em> probes.

<a id="b3"></a>

<strong><em>b.</em></strong> Show that for <em>i</em> = 1, 2, …, <em>n</em>, the probability is <em>O</em>(1/<em>n</em><sup>2</sup>) that the <em>i</em>th insertion requires more than 2 lg <em>n</em> probes.

<a id="b4"></a>

Let the random variable <em>X</em><sub><em>i</em></sub> denote the number of probes required by the <em>i</em>th insertion. You have shown in part (b) that Pr{<em>X</em><sub><em>i</em></sub> &gt; 2 lg <em>n</em>} = <em>O</em>(1/<em>n</em><sup>2</sup>). Let the random variable <em>X</em> = max {<em>X</em><sub><em>i</em></sub> : 1 ≤ <em>i</em> ≤ <em>n</em>} denote the maximum number of probes required by any of the <em>n</em> insertions.

<a id="b5"></a>

<strong><em>c.</em></strong> Show that Pr{<em>X</em> &gt; 2 lg <em>n</em>} = <em>O</em>(1/<em>n</em>).

<a id="b6"></a>

<strong><em>d.</em></strong> Show that the expected length E\[<em>X</em>\] of the longest probe sequence is <em>O</em>(lg <em>n</em>).

<a id="b7"></a>

<strong><em>11-2 Searching a static set</em></strong>

[Solution](clrs-sup-3-s-11-2.md#b0) · [Manual](clrs-sup-2-s-11-2.md#b0)

<a id="b8"></a>

You are asked to implement a searchable set of <em>n</em> elements in which the keys are numbers. The set is static (no INSERT or DELETE operations), and the only operation required is SEARCH. You are given an arbitrary amount of time to preprocess the <em>n</em> elements so that SEARCH operations run quickly.

<a id="b9"></a>

<strong><em>a.</em></strong> Show how to implement SEARCH in <em>O</em>(lg <em>n</em>) worst-case time using no extra storage beyond what is needed to store the elements of the set themselves.

<a id="b10"></a>

<strong><em>b.</em></strong> Consider implementing the set by open-address hashing on <em>m</em> slots, and assume independent uniform permutation hashing. What is the minimum amount of extra storage <em>m</em> − <em>n</em> required to make the average performance of an unsuccessful SEARCH operation be at least as good as the bound in part (a)? Your answer should be an asymptotic bound on <em>m</em> − <em>n</em> in terms of <em>n</em>.

<a id="b11"></a>

<strong><em>11-3 Slot-size bound for chaining</em></strong>

[Solution](clrs-sup-3-s-11-3.md#b0) · [Manual](clrs-sup-2-s-11-3.md#b0)

<a id="b12"></a>

Given a hash table with <em>n</em> slots, with collisions resolved by chaining, suppose that <em>n</em> keys are inserted into the table. Each key is equally likely to be hashed to each slot. Let <em>M</em> be the maximum number of keys in any slot after all the keys have been inserted. Your mission is to prove an <em>O</em>(lg <em>n</em> / lg lg <em>n</em>) upper bound on E\[<em>M</em>\], the expected value of <em>M</em>.

<a id="b13"></a>

<strong><em>a.</em></strong> Argue that the probability <em>Q</em><sub><em>k</em></sub> that exactly <em>k</em> keys hash to a particular slot is given by

<a id="b14"></a>

$$
Q_k=\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}\binom nk\,,
$$

<a id="b15"></a>

<strong><em>b.</em></strong> Let <em>P</em><sub><em>k</em></sub> be the probability that <em>M</em> = <em>k</em>, that is, the probability that the slot containing the most keys contains <em>k</em> keys. Show that <em>P</em><sub><em>k</em></sub> ≤ <em>nQ</em><sub><em>k</em></sub>.

<a id="b16"></a>

<strong><em>c.</em></strong> Show that <em>Q</em><sub><em>k</em></sub> &lt; <em>e</em><sup><em>k</em></sup>/<em>k</em><sup><em>k</em></sup>. <em>Hint:</em> Use Stirling’s approximation, equation (3.25) on page 67.

<a id="b17"></a>

<strong><em>d.</em></strong> Show that there exists a constant <em>c</em> &gt; 1 such that Q<sub>k<sub>0</sub></sub> &lt; 1/n<sup>3</sup> for <em>k</em><sub>0</sub> = <em>c</em> lg <em>n</em> / lg lg <em>n</em>. Conclude that <em>P</em><sub><em>k</em></sub> &lt; 1/<em>n</em><sup>2</sup> for <em>k</em> ≥ <em>k</em><sub>0</sub> = <em>c</em> lg <em>n</em> / lg lg <em>n</em>.

<a id="b18"></a>

<strong><em>e.</em></strong> Argue that

<a id="b19"></a>

$$
\mathrm E[M]\le\Pr\left\{M>\frac{c\lg n}{\lg\lg n}\right\}\cdot n+\Pr\left\{M\le\frac{c\lg n}{\lg\lg n}\right\}\cdot\frac{c\lg n}{\lg\lg n}\,.
$$

<a id="b20"></a>

Conclude that E\[<em>M</em>\] = <em>O</em>(lg <em>n</em> / lg lg <em>n</em>).

<a id="b21"></a>

<strong><em>11-4 Hashing and authentication</em></strong>

<a id="b22"></a>

Let ℋ be a family of hash functions in which each hash function <em>h</em> ∈ ℋ maps the universe <em>U</em> of keys to {0, 1, …, <em>m</em> − 1}.

<a id="b23"></a>

<strong><em>a.</em></strong> Show that if the family ℋ of hash functions is 2-independent, then it is universal.

<a id="b24"></a>

<strong><em>b.</em></strong> Suppose that the universe <em>U</em> is the set of <em>n</em>-tuples of values drawn from ℤ<sub><em>p</em></sub> = {0, 1, …, <em>p</em> − 1}, where <em>p</em> is prime. Consider an element <em>x</em> = 〈<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>n</em>−1</sub>〉 ∈ <em>U</em>. For any <em>n</em>-tuple <em>a</em> = 〈<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em>−1</sub>〉 ∈ <em>U</em>, define the hash function <em>h</em><sub><em>a</em></sub> by

<a id="b25"></a>

$$
h_a(x)=\left(\sum_{j=0}^{n-1}a_j x_j\right)\bmod p\,.
$$

<a id="b26"></a>

Let ℋ = {<em>h</em><sub><em>a</em></sub> : <em>a</em> ∈ <em>U</em>}. Show that ℋ is universal, but not 2-independent. (<em>Hint:</em> Find a key for which all hash functions in ℋ produce the same value.)

<a id="b27"></a>

<strong><em>c.</em></strong> Suppose that we modify ℋ slightly from part (b): for any <em>a</em> ∈ <em>U</em> and for any <em>b</em> ∈ ℤ<sub><em>p</em></sub>, define

<a id="b28"></a>

$$
h'_{ab}(x)=\left(\sum_{j=0}^{n-1}a_j x_j+b\right)\bmod p
$$

<a id="b29"></a>

and ℋ′ = {h′<sub>ab</sub> : a ∈ U and b ∈ ℤ<sub>p</sub>}. Argue that ℋ′ is 2-independent. (<em>Hint:</em> Consider fixed <em>n</em>-tuples <em>x</em> ∈ <em>U</em> and <em>y</em> ∈ <em>U</em>, with <em>x</em><sub><em>i</em></sub> ≠ <em>y</em><sub><em>i</em></sub> for some <em>i</em>. What happens to h′<sub>ab</sub>(x) and h′<sub>ab</sub>(y) as <em>a</em><sub><em>i</em></sub> and <em>b</em> range over ℤ<sub><em>p</em></sub>?)

<a id="b30"></a>

<strong><em>d.</em></strong> Alice and Bob secretly agree on a hash function <em>h</em> from a 2-independent family ℋ of hash functions. Each <em>h</em> ∈ ℋ maps from a universe of keys <em>U</em> to ℤ<sub><em>p</em></sub>, where <em>p</em> is prime. Later, Alice sends a message <em>m</em> to Bob over the internet, where <em>m</em> ∈ <em>U</em>. She authenticates this message to Bob by also sending an authentication tag <em>t</em> = <em>h</em>(<em>m</em>), and Bob checks that the pair (<em>m</em>, <em>t</em>) he receives indeed satisfies <em>t</em> = <em>h</em>(<em>m</em>). Suppose that an adversary intercepts (<em>m</em>, <em>t</em>) en route and tries to fool Bob by replacing the pair (<em>m</em>, <em>t</em>) with a different pair (<em>m</em>′, <em>t</em>′). Argue that the probability that the adversary succeeds in fooling Bob into accepting (<em>m</em>′, <em>t</em>′) is at most 1/<em>p</em>, no matter how much computing power the adversary has, even if the adversary knows the family ℋ of hash functions used.
