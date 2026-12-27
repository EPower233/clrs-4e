# 31.7 The RSA public-key cryptosystem

原版第 1206–1215 页 · [中文](../zh/clrs-31-7.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.7 RSA公钥加密系统](../../references/clrs.pdf#page=575)

<a id="b0"></a>

With a public-key cryptosystem, you can <strong><em>encrypt</em></strong> messages sent between two communicating parties so that an eavesdropper who overhears the encrypted messages will not be able to decode, or <strong><em>decrypt</em></strong>, them. A public-key cryptosystem also enables a party to append an unforgeable “digital signature” to the end of an electronic message. Such a signature is the electronic version of a handwritten signature on a paper document. It can be easily checked by anyone, forged by no one, yet loses its validity if any bit of the message is altered. It therefore provides authentication of both the identity of the signer and the contents of the signed message. It is the perfect tool for electronically signed business contracts, electronic checks, electronic purchase orders, and other electronic communications that parties wish to authenticate.

<a id="b1"></a>

The RSA public-key cryptosystem relies on the dramatic difference between the ease of finding large prime numbers and the difficulty of factoring the product of two large prime numbers. [Section 31.8](clrs-31-8.md) describes an efficient procedure for finding large prime numbers.

<a id="b2"></a>

### Public-key cryptosystems

<a id="b3"></a>

In a public-key cryptosystem, each participant has both a <strong><em>public key</em></strong> and a <strong><em>secret key</em></strong>. Each key is a piece of information. For example, in the RSA cryptosystem, each key consists of a pair of integers. The participants “Alice” and “Bob” are traditionally used in cryptography examples. We denote the public keys for Alice and Bob as <em>P</em><sub><em>A</em></sub> and <em>P</em><sub><em>B</em></sub>, respectively, and likewise the secret keys are <em>S</em><sub><em>A</em></sub> for Alice and <em>S</em><sub><em>B</em></sub> for Bob.

<a id="b4"></a>

Each participant creates his or her own public and secret keys. Secret keys are kept secret, but public keys can be revealed to anyone or even published. In fact, it is often convenient to assume that everyone’s public key is available in a public directory, so that any participant can easily obtain the public key of any other participant.

<a id="b5"></a>

![Figure 31.5 Encryption in a public key system. Bob encrypts the message M using Alice’s…](../../assets/clrs/i17580.jpg)

<a id="b6"></a>

<strong>[Figure 31.5](clrs-31-7.md#b5)</strong> Encryption in a public key system. Bob encrypts the message <em>M</em> using Alice’s public key <em>P</em><sub><em>A</em></sub> and transmits the resulting ciphertext <em>C</em> = <em>P</em><sub><em>A</em></sub>(<em>M</em>) over a communication channel to Alice. An eavesdropper who captures the transmitted ciphertext gains no information about <em>M</em>. Alice receives <em>C</em> and decrypts it using her secret key to obtain the original message <em>M</em> = <em>S</em><sub><em>A</em></sub>(<em>C</em>).

<a id="b7"></a>

The public and secret keys specify functions that can be applied to any message. Let 𝒟 denote the set of permissible messages. For example, 𝒟 might be the set of all finite-length bit sequences. The simplest, and original, formulation of public-key cryptography requires one-to-one functions from 𝒟 to itself, based on the public and secret keys. We denote the function based on Alice’s public key <em>P</em><sub><em>A</em></sub> by <em>P</em><sub><em>A</em></sub>() and the function based on her secret key <em>S</em><sub><em>A</em></sub> by <em>S</em><sub><em>A</em></sub>(). The functions <em>P</em><sub><em>A</em></sub>() and <em>S</em><sub><em>A</em></sub>() are thus permutations of 𝒟. We assume that the functions <em>P</em><sub><em>A</em></sub>() and <em>S</em><sub><em>A</em></sub>() are efficiently computable given the corresponding keys <em>P</em><sub><em>A</em></sub> and <em>S</em><sub><em>A</em></sub>.

<a id="b8"></a>

The public and secret keys for any participant are a “matched pair” in that they specify functions that are inverses of each other. That is,

<a id="b9"></a>

M = S<sub>A</sub>(P<sub>A</sub>(M)),  (31.35)<br>M = P<sub>A</sub>(S<sub>A</sub>(M))  (31.36)

<a id="b10"></a>

for any message <em>M</em> ∈ 𝒟. Transforming <em>M</em> with the two keys <em>P</em><sub><em>A</em></sub> and <em>S</em><sub><em>A</em></sub> successively, in either order, yields back the original message <em>M</em>.

<a id="b11"></a>

A public-key cryptosystem requires that Alice, and only Alice, be able to compute the function <em>S</em><sub><em>A</em></sub>() in any practical amount of time. This assumption is crucial to keeping encrypted messages sent to Alice private and to knowing that Alice’s digital signatures are authentic. Alice must keep her key <em>S</em><sub><em>A</em></sub> secret. If she does not, whoever else has access to <em>S</em><sub><em>A</em></sub> can decrypt messages intended only for Alice and can also forge her digital signature. The assumption that only Alice can reasonably compute <em>S</em><sub><em>A</em></sub>() must hold even though everyone knows <em>P</em><sub><em>A</em></sub> and can compute <em>P</em><sub><em>A</em></sub>(), the inverse function to <em>S</em><sub><em>A</em></sub>(), efficiently. These requirements appear formidable, but we’ll see how to satisfy them.

<a id="b12"></a>

In a public-key cryptosystem, encryption works as shown in [Figure 31.5](clrs-31-7.md#b5). Suppose that Bob wishes to send Alice a message <em>M</em> encrypted so that it looks like

<a id="b13"></a>

![Figure 31.6 Digital signatures in a public-key system. Alice signs the message M′ by ap…](../../assets/clrs/i17589.jpg)

<a id="b14"></a>

<strong>[Figure 31.6](clrs-31-7.md#b13)</strong> Digital signatures in a public-key system. Alice signs the message <em>M</em>′ by appending her digital signature <em>σ</em> = <em>S</em><sub><em>A</em></sub>(<em>M</em>′) to it. She transmits the message/signature pair (<em>M</em>′, <em>σ</em>) to Bob, who verifies it by checking the equation <em>M</em>′ = <em>P</em><sub><em>A</em></sub>(<em>σ</em>). If the equation holds, he accepts (<em>M</em>′, <em>σ</em>) as a message that Alice has signed.

<a id="b15"></a>

unintelligible gibberish to an eavesdropper. The scenario for sending the message goes as follows.

<a id="b16"></a>

- Bob obtains Alice’s public key <em>P</em><sub><em>A</em></sub>, perhaps from a public directory or perhaps directly from Alice.

<a id="b17"></a>

- Bob computes the <strong><em>ciphertext</em></strong> <em>C</em> = <em>P</em><sub><em>A</em></sub>(<em>M</em>) corresponding to the message <em>M</em> and sends <em>C</em> to Alice.

<a id="b18"></a>

- When Alice receives the ciphertext <em>C</em>, she applies her secret key <em>S</em><sub><em>A</em></sub> to retrieve the original message: <em>S</em><sub><em>A</em></sub>(<em>C</em>) = <em>S</em><sub><em>A</em></sub>(<em>P</em><sub><em>A</em></sub>(<em>M</em>)) = <em>M</em>.

<a id="b19"></a>

Because <em>S</em><sub><em>A</em></sub>() and <em>P</em><sub><em>A</em></sub>() are inverse functions, Alice can compute <em>M</em> from <em>C</em>. Because only Alice is able to compute <em>S</em><sub><em>A</em></sub>(), only Alice can compute <em>M</em> from <em>C</em>. Because Bob encrypts <em>M</em> using <em>P</em><sub><em>A</em></sub>(), only Alice can understand the transmitted message.

<a id="b20"></a>

Digital signatures can be implemented within this formulation of a public-key cryptosystem. (There are other ways to construct digital signatures, but we won’t go into them here.) Suppose now that Alice wishes to send Bob a digitally signed response <em>M</em>′. [Figure 31.6](clrs-31-7.md#b13) shows how the digital-signature scenario proceeds.

<a id="b21"></a>

- Alice computes her <strong><em>digital signature</em></strong> <em>σ</em> for the message <em>M</em>′ using her secret key <em>S</em><sub><em>A</em></sub> and the equation <em>σ</em> = <em>S</em><sub><em>A</em></sub>(<em>M</em>′).

<a id="b22"></a>

- Alice sends the message/signature pair (<em>M</em>′, <em>σ</em>) to Bob.

<a id="b23"></a>

- When Bob receives (<em>M</em>′, <em>σ</em>), he can verify that it originated from Alice by using Alice’s public key to verify the equation <em>M</em>′ = <em>P</em><sub><em>A</em></sub>(<em>σ</em>). (Presumably, <em>M</em>′ contains Alice’s name, so that Bob knows whose public key to use.) If the equation holds, then Bob concludes that the message <em>M</em>′ was actually signed by Alice. If the equation fails to hold, Bob concludes either that the information he received was corrupted by transmission errors or that the pair (<em>M</em>′, <em>σ</em>) is an attempted forgery.

<a id="b24"></a>

Because a digital signature provides both authentication of the signer’s identity and authentication of the contents of the signed message, it is analogous to a handwritten signature at the end of a written document.

<a id="b25"></a>

A digital signature must be verifiable by anyone who has access to the signer’s public key. A signed message can be verified by one party and then passed on to other parties who can also verify the signature. For example, the message might be an electronic check from Alice to Bob. After Bob verifies Alice’s signature on the check, he can give the check to his bank, who can then also verify the signature and effect the appropriate funds transfer.

<a id="b26"></a>

A signed message may or may not be encrypted. The message can be “in the clear” and not protected from disclosure. By composing the above protocols for encryption and for signatures, Alice can create a message to Bob that is both signed and encrypted. Alice first appends her digital signature to the message and then encrypts the resulting message/signature pair with Bob’s public key. Bob decrypts the received message with his secret key to obtain both the original message and its digital signature. Bob can then verify the signature using Alice’s public key. The corresponding combined process using paper-based systems would be to sign the paper document and then seal the document inside a paper envelope that is opened only by the intended recipient.

<a id="b27"></a>

### The RSA cryptosystem

<a id="b28"></a>

In the <strong><em>RSA public-key cryptosystem</em></strong>, a participant creates a public key and a secret key with the following procedure: 1. Select at random two large prime numbers <em>p</em> and <em>q</em> such that <em>p</em> ≠ <em>q</em>. The primes <em>p</em> and <em>q</em> might be, say, 1024 bits each.

<a id="b29"></a>

2\. Compute <em>n</em> = <em>pq</em>.

<a id="b30"></a>

3\. Select a small odd integer <em>e</em> that is relatively prime to <em>ϕ</em>(<em>n</em>), which, by equation (31.21), equals (<em>p</em> – 1)(<em>q</em> – 1).

<a id="b31"></a>

4\. Compute <em>d</em> as the multiplicative inverse of <em>e</em>, modulo <em>ϕ</em>(<em>n</em>). ([Corollary 31.26](clrs-31-4.md#b42) guarantees that <em>d</em> exists and is uniquely defined. You can use the technique of [Section 31.4](clrs-31-4.md) to compute <em>d</em>, given <em>e</em> and <em>ϕ</em>(<em>n</em>).)

<a id="b32"></a>

5\. Publish the pair <em>P</em> = (<em>e</em>, <em>n</em>) as the participant’s <strong><em>RSA public key</em></strong>.

<a id="b33"></a>

6\. Keep secret the pair <em>S</em> = (<em>d</em>, <em>n</em>) as the participant’s <strong><em>RSA secret key</em></strong>.

<a id="b34"></a>

For this scheme, the domain 𝒟 is the set ℤ<sub><em>n</em></sub>. To transform a message <em>M</em> associated with a public key <em>P</em> = (<em>e</em>, <em>n</em>), compute

<a id="b35"></a>

P(M) = M<sup>e</sup> mod n.  (31.37)

<a id="b36"></a>

To transform a ciphertext <em>C</em> associated with a secret key <em>S</em> = (<em>d</em>, <em>n</em>), compute

<a id="b37"></a>

S(C) = C<sup>d</sup> mod n.  (31.38)

<a id="b38"></a>

These equations apply to both encryption and signatures. To create a signature, the signer’s secret key is applied to the message to be signed, rather than to a ciphertext. To verify a signature, the public key of the signer is applied to the signature rather than to a message to be encrypted.

<a id="b39"></a>

To implement the public-key and secret-key operations (31.37) and (31.38), you can use the procedure MODULAR-EXPONENTIATION described in [Section 31.6](clrs-31-6.md). To analyze the running time of these operations, assume that the public key (<em>e</em>, <em>n</em>) and secret key (<em>d</em>, <em>n</em>) satisfy lg <em>e</em> = <em>O</em>(1), lg <em>d</em> ≤ <em>β</em>, and lg <em>n</em> ≤ <em>β</em>. Then, applying a public key requires <em>O</em>(1) modular multiplications and uses <em>O</em>(<em>β</em><sup>2</sup>) bit operations. Applying a secret key requires <em>O</em>(<em>β</em>) modular multiplications, using <em>O</em>(<em>β</em><sup>3</sup>) bit operations.

<a id="b40"></a>

> <strong><em>Theorem 31.36 (Correctness of RSA)</em></strong>

<a id="b41"></a>

The RSA equations (31.37) and (31.38) define inverse transformations of ℤ<sub><em>n</em></sub> satisfying equations (31.35) and (31.36).

<a id="b42"></a>

<strong><em>Proof</em></strong> From equations (31.37) and (31.38), we have that for any <em>M</em> ∈ ℤ<sub><em>n</em></sub>,

<a id="b43"></a>

<em>P</em>(<em>S</em>(<em>M</em>)) = <em>S</em>(<em>P</em>(<em>M</em>)) = <em>M</em><sup><em>ed</em></sup> (mod <em>n</em>).

<a id="b44"></a>

Since <em>e</em> and <em>d</em> are multiplicative inverses modulo <em>ϕ</em>(<em>n</em>) = (<em>p</em> – 1)(<em>q</em> – 1),

<a id="b45"></a>

<em>ed</em> = 1 + <em>k</em>(<em>p</em> – 1)(<em>q</em> – 1)

<a id="b46"></a>

for some integer <em>k</em>. But then, if <em>M</em> ≠ 0 (mod <em>p</em>), we have

<a id="b47"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em>(<em>M</em><sup><em>p</em>–1</sup>)<sup><em>k</em>(<em>q</em>–1)</sup> (mod <em>p</em>)<br>= <em>M</em>((<em>M</em> mod <em>p</em>)<sup><em>p</em>–1</sup>)<sup><em>k</em>(<em>q</em>–1)</sup> (mod <em>p</em>)<br>= <em>M</em>(1)<sup><em>k</em>(<em>q</em>–1)</sup> (mod <em>p</em>) (by [Theorem 31.31](clrs-31-6.md#b10))<br>= <em>M</em> (mod <em>p</em>)

<a id="b48"></a>

Also, <em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>p</em>) if <em>M</em> = 0 (mod <em>p</em>). Thus,

<a id="b49"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>p</em>)

<a id="b50"></a>

for all <em>M</em>. Similarly,

<a id="b51"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>q</em>)

<a id="b52"></a>

for all <em>M</em>. Thus, by [Corollary 31.29](clrs-31-5.md#b26) to the Chinese remainder theorem,

<a id="b53"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>n</em>)

<a id="b54"></a>

for all <em>M</em>. ▪

<a id="b55"></a>

The security of the RSA cryptosystem rests in large part on the difficulty of factoring large integers. If an adversary can factor the modulus <em>n</em> in a public key, then the adversary can derive the secret key from the public key, using the knowledge of the factors <em>p</em> and <em>q</em> in the same way that the creator of the public key used them. Therefore, if factoring large integers is easy, then breaking the RSA cryptosystem is easy. The converse statement, that if factoring large integers is hard, then breaking RSA is hard, is unproven. After two decades of research, however, no easier method has been found to break the RSA public-key cryptosystem than to factor the modulus <em>n</em>. And factoring large integers is surprisingly difficult. By randomly selecting and multiplying together two 1024-bit primes, you can create a public key that cannot be “broken” in any feasible amount of time with current technology. In the absence of a fundamental breakthrough in the design of number-theoretic algorithms, and when implemented with care following recommended standards, the RSA cryptosystem is capable of providing a high degree of security in applications.

<a id="b56"></a>

In order to achieve security with the RSA cryptosystem, however, you should use integers that are quite long—more than 1000 bits—to resist possible advances in the art of factoring. In 2021, RSA moduli are commonly in the range of 2048 to 4096 bits. To create moduli of such sizes, you must find large primes efficiently. [Section 31.8](clrs-31-8.md) addresses this problem.

<a id="b57"></a>

For efficiency, RSA is often used in a “hybrid” or “key-management” mode with fast cryptosystems that are not public-key cryptosystems. With such a <strong><em>symmetric-key</em></strong> system, the encryption and decryption keys are identical. If Alice wishes to send a long message <em>M</em> to Bob privately, she selects a random key <em>K</em> for the fast symmetric-key cryptosystem and encrypts <em>M</em> using <em>K</em>, obtaining ciphertext <em>C</em>, where <em>C</em> is as long as <em>M</em>, but <em>K</em> is quite short. Then she encrypts <em>K</em> using Bob’s public RSA key. Since <em>K</em> is short, computing <em>P</em><sub><em>B</em></sub>(<em>K</em>) is fast (much faster than computing <em>P</em><sub><em>B</em></sub>(<em>M</em>)). She then transmits (<em>C</em>, <em>P</em><sub><em>B</em></sub>(<em>K</em>)) to Bob, who decrypts <em>P</em><sub><em>B</em></sub>(<em>K</em>) to obtain <em>K</em> and then uses <em>K</em> to decrypt <em>C</em>, obtaining <em>M</em>.

<a id="b58"></a>

A similar hybrid approach creates digital signatures efficiently. This approach combines RSA with a public <strong><em>collision-resistant hash function</em></strong> <em>h</em>—a function that is easy to compute but for which it is computationally infeasible to find two messages <em>M</em> and <em>M</em>′ such that <em>h</em>(<em>M</em>) = <em>h</em>(<em>M</em>′). The value <em>h</em>(<em>M</em>) is a short (say, 256-bit) “fingerprint” of the message <em>M</em>. If Alice wishes to sign a message <em>M</em>, she first applies <em>h</em> to <em>M</em> to obtain the fingerprint <em>h</em>(<em>M</em>), which she then encrypts with her secret key. She sends (<em>M</em>, <em>S</em><sub><em>A</em></sub>(<em>h</em>(<em>M</em>))) to Bob as her signed version of <em>M</em>. Bob can verify the signature by computing <em>h</em>(<em>M</em>) and verifying that <em>P</em><sub><em>A</em></sub> applied to <em>S</em><sub><em>A</em></sub>(<em>h</em>(<em>M</em>)) as received equals <em>h</em>(<em>M</em>). Because no one can create two messages with the same fingerprint, it is computationally infeasible to alter a signed message and preserve the validity of the signature.

<a id="b59"></a>

One way to distribute public keys uses <strong><em>certificates</em></strong>. For example, assume that there is a “trusted authority” <em>T</em> whose public key is known by everyone. Alice can obtain from <em>T</em> a signed message (her certificate) stating that “Alice’s public key is <em>P</em><sub><em>A</em></sub>.” This certificate is “self-authenticating” since everyone knows <em>P</em><sub><em>T</em></sub>. Alice can include her certificate with her signed messages, so that the recipient has Alice’s public key immediately available in order to verify her signature. Because her key was signed by <em>T</em>, the recipient knows that Alice’s key is really Alice’s.

<a id="b60"></a>

### Exercises

<a id="b61"></a>

<strong>31.7-1</strong> Consider an RSA key set with <em>p</em> = 11, <em>q</em> = 29, <em>n</em> = 319, and <em>e</em> = 3. What value of <em>d</em> should be used in the secret key? What is the encryption of the message <em>M</em> = 100?

<a id="b62"></a>

<strong>31.7-2</strong> Prove that if Alice’s public exponent <em>e</em> is 3 and an adversary obtains Alice’s secret exponent <em>d</em>, where 0 &lt; <em>d</em> &lt; <em>ϕ</em>(<em>n</em>), then the adversary can factor Alice’s modulus <em>n</em> in time polynomial in the number of bits in <em>n</em>. (Although you are not asked to prove it, you might be interested to know that this result remains true even if the condition <em>e</em> = 3 is removed. See Miller [\[327\]](clrs-bibliography-301.md#b26).)

<a id="b63"></a>

<strong>★ 31.7-3</strong> Prove that RSA is multiplicative in the sense that

<a id="b64"></a>

<em>P</em><sub><em>A</em></sub>(<em>M</em><sub>1</sub>)<em>P</em><sub><em>A</em></sub>(<em>M</em><sub>2</sub>) = <em>P</em><sub><em>A</em></sub>(<em>M</em><sub>1</sub><em>M</em><sub>2</sub>) (mod <em>n</em>).

<a id="b65"></a>

Use this fact to prove that if an adversary had a procedure that could efficiently decrypt 1% of messages from ℤ<sub><em>n</em></sub> encrypted with <em>P</em><sub><em>A</em></sub>, then the adversary could employ a probabilistic algorithm to decrypt every message encrypted with <em>P</em><sub><em>A</em></sub> with high probability.
