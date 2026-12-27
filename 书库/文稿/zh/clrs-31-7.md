# 31.7 RSA 公钥密码体制

原版第 1206–1215 页 · [English](../en/clrs-31-7.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 31.7 RSA公钥加密系统](../../references/clrs.pdf#page=575)

<a id="b0"></a>

使用公钥密码体制，可以对通信双方之间传送的消息进行加密，使得窃听者即使截获加密的消息，也无法将其解码，即解密。公钥密码体制还允许一方在电子消息末尾附加一个不可伪造的“数字签名”。这种签名相当于纸质文档上手写签名的电子版本。任何人都能轻松验证它，却没有人能伪造它，而且只要消息中有一位被改动，签名就会失效。因此，数字签名既能认证签名者的身份，又能认证所签消息的内容。对于采用电子签名的商业合同、电子支票、电子采购订单及其他各方希望认证的电子通信，数字签名都是理想的工具。

<a id="b1"></a>

RSA 公钥密码体制所依据的是，寻找大素数相当容易，而将两个大素数的乘积分解为因数却十分困难，二者难度相差悬殊。[第 31.8 节](clrs-31-8.md)将介绍一种高效寻找大素数的过程。

<a id="b2"></a>

### 公钥密码体制

<a id="b3"></a>

在公钥密码体制中，每个参与者都有一把公钥和一把私钥。每把密钥都是一段信息。例如，在 RSA 密码体制中，每把密钥都由一对整数组成。密码学的例子通常用“Alice”和“Bob”作为参与者。我们将 Alice 和 Bob 的公钥分别记为 <em>P</em><sub><em>A</em></sub> 和 <em>P</em><sub><em>B</em></sub>，同样，Alice 的私钥记为 <em>S</em><sub><em>A</em></sub>，Bob 的私钥记为 <em>S</em><sub><em>B</em></sub>。

<a id="b4"></a>

每个参与者都创建自己的公钥和私钥。私钥必须保密，而公钥可以透露给任何人，甚至可以公开发布。事实上，通常可以方便地假设每个人的公钥都能在一个公共目录中查到，这样，任何参与者都可以轻松获得其他任一参与者的公钥。

<a id="b5"></a>

![Figure 31.5 Encryption in a public key system. Bob encrypts the message M using Alice’s…](../../assets/clrs/i17580.jpg)

<a id="b6"></a>

<strong>[图 31.5](clrs-31-7.md#b5)</strong> 公钥系统中的加密。Bob 用 Alice 的公钥 <em>P</em><sub><em>A</em></sub> 加密消息 <em>M</em>，将得到的密文 <em>C</em> = <em>P</em><sub><em>A</em></sub>(<em>M</em>) 通过通信信道发送给 Alice。窃听者即使截获传送的密文，也无法获得有关 <em>M</em> 的任何信息。Alice 收到 <em>C</em> 后，用自己的私钥将其解密，得到原消息 <em>M</em> = <em>S</em><sub><em>A</em></sub>(<em>C</em>)。

<a id="b7"></a>

公钥和私钥分别指定可以应用于任意消息的函数。用 𝒟 表示允许的消息的集合。例如，𝒟 可以是所有有限长度的位序列的集合。公钥密码学最简单、也是最初的表述要求，基于公钥和私钥的函数都是从 𝒟 到它自身的一一映射。我们将基于 Alice 的公钥 <em>P</em><sub><em>A</em></sub> 的函数记为 <em>P</em><sub><em>A</em></sub>()，将基于她的私钥 <em>S</em><sub><em>A</em></sub> 的函数记为 <em>S</em><sub><em>A</em></sub>()。因此，函数 <em>P</em><sub><em>A</em></sub>() 和 <em>S</em><sub><em>A</em></sub>() 都是 𝒟 上的置换。我们假设，给定相应的密钥 <em>P</em><sub><em>A</em></sub> 和 <em>S</em><sub><em>A</em></sub>，就可以高效地计算函数 <em>P</em><sub><em>A</em></sub>() 和 <em>S</em><sub><em>A</em></sub>()。

<a id="b8"></a>

每个参与者的公钥和私钥都“相互匹配”，即它们指定的函数互为逆函数。也就是说，

<a id="b9"></a>

M = S<sub>A</sub>(P<sub>A</sub>(M)),  (31.35)<br>M = P<sub>A</sub>(S<sub>A</sub>(M))  (31.36)

<a id="b10"></a>

对任意消息 <em>M</em> ∈ 𝒟 都成立。用两把密钥 <em>P</em><sub><em>A</em></sub> 和 <em>S</em><sub><em>A</em></sub> 依次变换 <em>M</em>，无论按哪种顺序，都能得到原消息 <em>M</em>。

<a id="b11"></a>

公钥密码体制要求，在实际可接受的时间内，有且只有 Alice 能够计算函数 <em>S</em><sub><em>A</em></sub>()。要使发给 Alice 的加密消息保持私密，并确信 Alice 的数字签名真实可信，这一假设至关重要。Alice 必须将她的密钥 <em>S</em><sub><em>A</em></sub> 保密。否则，其他任何能获得 <em>S</em><sub><em>A</em></sub> 的人都能解密原本只发给 Alice 的消息，还能伪造她的数字签名。即使人人都知道 <em>P</em><sub><em>A</em></sub>，因而能高效计算 <em>S</em><sub><em>A</em></sub>() 的逆函数 <em>P</em><sub><em>A</em></sub>()，也必须保证只有 Alice 能在合理的时间内计算 <em>S</em><sub><em>A</em></sub>()。这些要求似乎很难达到，但我们将看到如何满足它们。

<a id="b12"></a>

在公钥密码系统中，加密的工作原理如[图 31.5](clrs-31-7.md#b5) 所示。假设鲍勃想给艾丽斯发送一条消息 <em>M</em>，并将其加密，使它在

<a id="b13"></a>

![Figure 31.6 Digital signatures in a public-key system. Alice signs the message M′ by ap…](../../assets/clrs/i17589.jpg)

<a id="b14"></a>

<strong>[图 31.6](clrs-31-7.md#b13)</strong> 公钥系统中的数字签名。艾丽斯将自己的数字签名 <em>σ</em> = <em>S</em><sub><em>A</em></sub>(<em>M</em>′) 附在消息 <em>M</em>′ 之后，从而对消息签名。她把消息与签名组成的二元组 (<em>M</em>′, <em>σ</em>) 发送给鲍勃，鲍勃通过检查等式 <em>M</em>′ = <em>P</em><sub><em>A</em></sub>(<em>σ</em>) 来进行验证。若等式成立，他就接受 (<em>M</em>′, <em>σ</em>)，认定这是艾丽斯签过名的消息。

<a id="b15"></a>

窃听者看来是一串无法理解的乱码。发送消息的过程如下。

<a id="b16"></a>

- 鲍勃取得艾丽斯的公钥 <em>P</em><sub><em>A</em></sub>，可能从公共目录中获取，也可能直接从艾丽斯那里获取。

<a id="b17"></a>

- 鲍勃计算消息 <em>M</em> 对应的密文 <em>C</em> = <em>P</em><sub><em>A</em></sub>(<em>M</em>)，并将 <em>C</em> 发给艾丽斯。

<a id="b18"></a>

- 艾丽斯收到密文 <em>C</em> 后，用自己的私钥 <em>S</em><sub><em>A</em></sub> 恢复原始消息，即 <em>S</em><sub><em>A</em></sub>(<em>C</em>) = <em>S</em><sub><em>A</em></sub>(<em>P</em><sub><em>A</em></sub>(<em>M</em>)) = <em>M</em>。

<a id="b19"></a>

由于 <em>S</em><sub><em>A</em></sub> () 和 <em>P</em><sub><em>A</em></sub> () 互为反函数，艾丽斯可以由 <em>C</em> 算出 <em>M</em>。由于只有艾丽斯能计算 <em>S</em><sub><em>A</em></sub> ()，因此也只有艾丽斯能由 <em>C</em> 算出 <em>M</em>。鲍勃使用 <em>P</em><sub><em>A</em></sub> () 对 <em>M</em> 加密，因此只有艾丽斯能够读懂传送的消息。

<a id="b20"></a>

在这种公钥密码系统的框架内可以实现数字签名。（还有其他构造数字签名的方法，这里不再展开。）现在假设艾丽斯希望给鲍勃发送一条带数字签名的回复 <em>M</em>′。[图 31.6](clrs-31-7.md#b13) 展示了数字签名的过程。

<a id="b21"></a>

- 艾丽斯使用自己的私钥 <em>S</em><sub><em>A</em></sub>，按等式 <em>σ</em> = <em>S</em><sub><em>A</em></sub>(<em>M</em>′) 计算她对消息 <em>M</em>′ 的数字签名 <em>σ</em>。

<a id="b22"></a>

- 艾丽斯将消息与签名组成的二元组 (<em>M</em>′, <em>σ</em>) 发送给鲍勃。

<a id="b23"></a>

- 鲍勃收到 (<em>M</em>′, <em>σ</em>) 后，可以用艾丽斯的公钥检查等式 <em>M</em>′ = <em>P</em><sub><em>A</em></sub>(<em>σ</em>) 是否成立，从而验证它是否来自艾丽斯。（可以假定 <em>M</em>′ 中包含艾丽斯的名字，因此鲍勃知道该使用谁的公钥。）若等式成立，鲍勃就断定消息 <em>M</em>′ 确实由艾丽斯签名。若等式不成立，鲍勃就断定，或者是传输错误损坏了所收到的信息，或者有人试图伪造二元组 (<em>M</em>′, <em>σ</em>)。

<a id="b24"></a>

数字签名既能认证签名者的身份，又能认证所签消息的内容，因此它类似于书面文件末尾的手写签名。

<a id="b25"></a>

任何能取得签名者公钥的人都必须能够验证数字签名。一方验证了一条带签名的消息后，可以将它转交给其他各方，后者同样可以验证签名。例如，消息可能是艾丽斯开给鲍勃的一张电子支票。鲍勃验证支票上艾丽斯的签名后，可以将支票交给自己的银行，银行也可以验证签名并完成相应的资金划转。

<a id="b26"></a>

带签名的消息可以加密，也可以不加密。消息可以采用“明文”形式，不采取防止内容泄露的保护措施。将上述加密协议与签名协议组合起来，艾丽斯就能创建一条发给鲍勃的、既有签名又经加密的消息。艾丽斯先将自己的数字签名附在消息之后，再用鲍勃的公钥加密所得的消息与签名二元组。鲍勃用自己的私钥解密收到的消息，得到原始消息及其数字签名。随后，鲍勃便可使用艾丽斯的公钥验证签名。在纸质文件系统中，相应的组合过程就是先在纸质文件上签名，再将文件封入一个只有指定收件人才会拆开的纸信封。

<a id="b27"></a>

### RSA 密码体制

<a id="b28"></a>

在 RSA 公钥密码系统中，参与者按以下步骤创建公钥和私钥：1. 随机选取两个大素数 <em>p</em> 和 <em>q</em>，满足 <em>p</em> ≠ <em>q</em>。例如，素数 <em>p</em> 和 <em>q</em> 可以各长 1024 位。

<a id="b29"></a>

2\. 计算 <em>n</em> = <em>pq</em>。

<a id="b30"></a>

3\. 选取一个与 <em>ϕ</em>(<em>n</em>) 互素的小奇数 <em>e</em>，其中由式 (31.21) 可知，前者等于 (<em>p</em> – 1)(<em>q</em> – 1)。

<a id="b31"></a>

4\. 计算 <em>e</em> 模 <em>ϕ</em>(<em>n</em>) 的乘法逆元 <em>d</em>。（[推论 31.26](clrs-31-4.md#b42) 保证 <em>d</em> 存在且唯一。给定 <em>e</em> 和 <em>ϕ</em>(<em>n</em>)，可以用[第 31.4 节](clrs-31-4.md)的技术计算 <em>d</em>。）

<a id="b32"></a>

5\. 将二元组 <em>P</em> = (<em>e</em>, <em>n</em>) 作为参与者的 RSA 公钥公布。

<a id="b33"></a>

6\. 将二元组 <em>S</em> = (<em>d</em>, <em>n</em>) 作为参与者的 RSA 私钥保密。

<a id="b34"></a>

在这一方案中，定义域 𝒟 是集合 ℤ<sub><em>n</em></sub>。要用公钥 <em>P</em> = (<em>e</em>, <em>n</em>) 对消息 <em>M</em> 做变换，计算

<a id="b35"></a>

P(M) = M<sup>e</sup> mod n.  (31.37)

<a id="b36"></a>

要用私钥 <em>S</em> = (<em>d</em>, <em>n</em>) 对密文 <em>C</em> 做变换，计算

<a id="b37"></a>

S(C) = C<sup>d</sup> mod n.  (31.38)

<a id="b38"></a>

这些等式既适用于加密，也适用于签名。创建签名时，签名者的私钥作用于待签名的消息，而非密文。验证签名时，签名者的公钥作用于签名，而非待加密的消息。

<a id="b39"></a>

可以使用[第 31.6 节](clrs-31-6.md)介绍的 MODULAR-EXPONENTIATION 过程来实现公钥运算 (31.37) 和私钥运算 (31.38)。为分析这些运算的运行时间，假设公钥 (<em>e</em>, <em>n</em>) 和私钥 (<em>d</em>, <em>n</em>) 满足 lg <em>e</em> = <em>O</em>(1), lg <em>d</em> ≤ <em>β</em> 和 lg <em>n</em> ≤ <em>β</em>。那么，使用一次公钥需要 <em>O</em>(1) 次模乘法，执行 <em>O</em>(<em>β</em><sup>2</sup>) 次位运算。使用一次私钥需要 <em>O</em>(<em>β</em>) 次模乘法，执行 <em>O</em>(<em>β</em><sup>3</sup>) 次位运算。

<a id="b40"></a>

> 定理 31.36（RSA 的正确性）

<a id="b41"></a>

RSA 等式 (31.37) 和 (31.38) 定义了 ℤ<sub><em>n</em></sub> 上互为逆变换的两个变换，它们满足式 (31.35) 和式 (31.36)。

<a id="b42"></a>

证明　由式 (31.37) 和式 (31.38) 可知，对任意 <em>M</em> ∈ ℤ<sub><em>n</em></sub>，有

<a id="b43"></a>

<em>P</em>(<em>S</em>(<em>M</em>)) = <em>S</em>(<em>P</em>(<em>M</em>)) = <em>M</em><sup><em>ed</em></sup> (mod <em>n</em>).

<a id="b44"></a>

由于 <em>e</em> 和 <em>d</em> 模 <em>ϕ</em>(<em>n</em>) = (<em>p</em> – 1)(<em>q</em> – 1) 互为乘法逆元，因此

<a id="b45"></a>

<em>ed</em> = 1 + <em>k</em>(<em>p</em> – 1)(<em>q</em> – 1)

<a id="b46"></a>

对某个整数 <em>k</em> 成立。于是，若 <em>M</em> ≠ 0 (mod <em>p</em>)，就有

<a id="b47"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em>(<em>M</em><sup><em>p</em>–1</sup>)<sup><em>k</em>(<em>q</em>–1)</sup> (mod <em>p</em>) <br> = <em>M</em>((<em>M</em> mod <em>p</em>)<sup><em>p</em>–1</sup>)<sup><em>k</em>(<em>q</em>–1)</sup> (mod <em>p</em>) <br> = <em>M</em>(1)<sup><em>k</em>(<em>q</em>–1)</sup> (mod <em>p</em>)（由[定理 31.31](clrs-31-6.md#b10) 得）<br> = <em>M</em> (mod <em>p</em>)

<a id="b48"></a>

此外，若 <em>M</em> = 0 (mod <em>p</em>)，也有 <em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>p</em>)。因此，

<a id="b49"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>p</em>)

<a id="b50"></a>

对所有 <em>M</em> 都成立。类似地，

<a id="b51"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>q</em>)

<a id="b52"></a>

对所有 <em>M</em> 都成立。因此，由中国剩余定理的[推论 31.29](clrs-31-5.md#b26) 可知，

<a id="b53"></a>

<em>M</em><sup><em>ed</em></sup> = <em>M</em> (mod <em>n</em>)

<a id="b54"></a>

对所有 <em>M</em> 都成立。▪

<a id="b55"></a>

The security of the RSA cryptosystem rests in large part on the difficulty of factoring large integers. If an adversary can factor the modulus <em>n</em> in a public key, then the adversary can derive the secret key from the public key, using the knowledge of the factors <em>p</em> and <em>q</em> in the same way that the creator of the public key used them. Therefore, if factoring large integers is easy, then breaking the RSA cryptosystem is easy. The converse statement, that if factoring large integers is hard, then breaking RSA is hard, is unproven. After two decades of research, however, no easier method has been found to break the RSA public-key cryptosystem than to factor the modulus <em>n</em>. And factoring large integers is surprisingly difficult. By randomly selecting and multiplying together two 1024-bit primes, you can create a public key that cannot be “broken” in any feasible amount of time with current technology. In the absence of a fundamental breakthrough in the design of number-theoretic algorithms, and when implemented with care following recommended standards, the RSA cryptosystem is capable of providing a high degree of security in applications.

<a id="b56"></a>

不过，为了保证 RSA 密码系统的安全性，应使用位数相当多的整数，即超过 1000 位的整数，以抵御因数分解技术可能取得的进展。2021 年，RSA 模数的常见长度为 2048 至 4096 位。要生成这样长的模数，必须高效地找到大素数。[第 31.8 节](clrs-31-8.md)将讨论这一问题。

<a id="b57"></a>

为了提高效率，RSA 经常以“混合”模式或“密钥管理”模式与快速的非公钥密码系统配合使用。在这种对称密钥系统中，加密密钥和解密密钥相同。若艾丽斯想秘密地给鲍勃发送一条长消息 <em>M</em>，她就为快速对称密钥密码系统选取一个随机密钥 <em>K</em>，用 <em>K</em> 对 <em>M</em> 加密，得到密文 <em>C</em>。其中 <em>C</em> 与 <em>M</em> 一样长，而 <em>K</em> 很短。随后，她用鲍勃的 RSA 公钥对 <em>K</em> 加密。由于 <em>K</em> 很短，计算 <em>P</em><sub><em>B</em></sub>(<em>K</em>) 很快（比计算 <em>P</em><sub><em>B</em></sub>(<em>M</em>) 快得多）。接着，她将 (<em>C</em>, <em>P</em><sub><em>B</em></sub>(<em>K</em>)) 发给鲍勃。鲍勃解密 <em>P</em><sub><em>B</em></sub>(<em>K</em>) 得到 <em>K</em>，再用 <em>K</em> 解密 <em>C</em>，得到 <em>M</em>。

<a id="b58"></a>

类似的混合方法也能高效地创建数字签名。该方法将 RSA 与一个公开的抗碰撞散列函数 <em>h</em> 结合起来。这个函数容易计算，但要找出两条不同的消息 <em>M</em> 和 <em>M</em>′ 使得 <em>h</em>(<em>M</em>) = <em>h</em>(<em>M</em>′)，在计算上是不可行的。值 <em>h</em>(<em>M</em>) 是消息 <em>M</em> 的一个很短的“指纹”（例如 256 位）。若艾丽斯想对消息 <em>M</em> 签名，她先对 <em>M</em> 应用 <em>h</em>，得到指纹 <em>h</em>(<em>M</em>)，然后用自己的私钥对指纹加密。她将 (<em>M</em>, <em>S</em><sub><em>A</em></sub>(<em>h</em>(<em>M</em>))) 作为 <em>M</em> 的签名版本发给鲍勃。鲍勃可以计算 <em>h</em>(<em>M</em>)，并检查将 <em>P</em><sub><em>A</em></sub> 作用于收到的 <em>S</em><sub><em>A</em></sub>(<em>h</em>(<em>M</em>)) 所得的值是否等于 <em>h</em>(<em>M</em>)，从而验证签名。由于没有人能够构造出两条指纹相同的不同消息，要在篡改带签名的消息的同时保持签名有效，在计算上是不可行的。

<a id="b59"></a>

分发公钥的一种方法是使用证书。例如，假设存在一个“可信机构”<em>T</em>，所有人都知道它的公钥。艾丽斯可以从 <em>T</em> 获得一条带签名的消息（她的证书），上面声明“艾丽斯的公钥是 <em>P</em><sub><em>A</em></sub>”。由于人人都知道 <em>P</em><sub><em>T</em></sub>，因此这个证书能够“自证真伪”。艾丽斯可以在自己签名的消息中附上证书，这样收件人就能立即取得艾丽斯的公钥来验证她的签名。由于她的公钥经过 <em>T</em> 签名，收件人知道这把公钥确实属于艾丽斯。

<a id="b60"></a>

### 练习

<a id="b61"></a>

<strong>31.7-1</strong> 考虑一组 RSA 密钥，其中 <em>p</em> = 11, <em>q</em> = 29, <em>n</em> = 319 且 <em>e</em> = 3。私钥中的 <em>d</em> 应取何值？消息 <em>M</em> = 100 加密后的结果是什么？

<a id="b62"></a>

<strong>31.7-2</strong> Prove that if Alice’s public exponent <em>e</em> is 3 and an adversary obtains Alice’s secret exponent <em>d</em>, where 0 &lt; <em>d</em> &lt; <em>ϕ</em>(<em>n</em>), then the adversary can factor Alice’s modulus <em>n</em> in time polynomial in the number of bits in <em>n</em>. (Although you are not asked to prove it, you might be interested to know that this result remains true even if the condition <em>e</em> = 3 is removed. See Miller [\[327\]](clrs-bibliography-301.md#b26).)

<a id="b63"></a>

<strong>★ 31.7-3</strong> Prove that RSA is multiplicative in the sense that

<a id="b64"></a>

<em>P</em><sub><em>A</em></sub>(<em>M</em><sub>1</sub>)<em>P</em><sub><em>A</em></sub>(<em>M</em><sub>2</sub>) = <em>P</em><sub><em>A</em></sub>(<em>M</em><sub>1</sub><em>M</em><sub>2</sub>) (mod <em>n</em>).

<a id="b65"></a>

Use this fact to prove that if an adversary had a procedure that could efficiently decrypt 1% of messages from ℤ<sub><em>n</em></sub> encrypted with <em>P</em><sub><em>A</em></sub>, then the adversary could employ a probabilistic algorithm to decrypt every message encrypted with <em>P</em><sub><em>A</em></sub> with high probability.
