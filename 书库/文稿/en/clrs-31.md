# 31 Number-Theoretic Algorithms

原版第 1164–1165 页 · [中文](../zh/clrs-31.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第31章 数论算法](../../references/clrs.pdf#page=557)

<a id="b0"></a>

Number theory was once viewed as a beautiful but largely useless subject in pure mathematics. Today number-theoretic algorithms are used widely, due in large part to the invention of cryptographic schemes based on large prime numbers. These schemes are feasible because we can find large primes quickly, and they are secure because we do not know how to factor the product of large primes (or solve related problems, such as computing discrete logarithms) efficiently. This chapter presents some of the number theory and related algorithms that underlie such applications.

<a id="b1"></a>

We start in [Section 31.1](clrs-31-1.md) by introducing basic concepts of number theory, such as divisibility, modular equivalence, and unique prime factorization. [Section 31.2](clrs-31-2.md) studies one of the world’s oldest algorithms: Euclid’s algorithm for computing the greatest common divisor of two integers, and [Section 31.3](clrs-31-3.md) reviews concepts of modular arithmetic. [Section 31.4](clrs-31-4.md) then explores the set of multiples of a given number <em>a</em>, modulo <em>n</em>, and shows how to find all solutions to the equation <em>ax</em> = <em>b</em> (mod <em>n</em>) by using Euclid’s algorithm. The Chinese remainder theorem is presented in [Section 31.5](clrs-31-5.md). [Section 31.6](clrs-31-6.md) considers powers of a given number <em>a</em>, modulo <em>n</em>, and presents a repeated-squaring algorithm for efficiently computing <em>a</em><sup><em>b</em></sup> mod <em>n</em>, given <em>a</em>, <em>b</em>, and <em>n</em>. This operation is at the heart of efficient primality testing and of much modern cryptography, such as the RSA public-key cryptosystem described in [Section 31.7](clrs-31-7.md). We wrap up in [Section 31.8](clrs-31-8.md), which examines a randomized primality test. This test finds large primes efficiently, an essential step in creating keys for the RSA cryptosystem.

<a id="b2"></a>

### Size of inputs and cost of arithmetic computations

<a id="b3"></a>

Because we’ll be working with large integers, we need to adjust how to think about the size of an input and about the cost of elementary arithmetic operations.

<a id="b4"></a>

In this chapter, a “large input” typically means an input containing “large integers” rather than an input containing “many integers” (as for sorting). Thus, the size of an input depends on the <em>number of bits</em> required to represent that input, not just the number of integers in the input. An algorithm with integer inputs <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, …, <em>a</em><sub><em>k</em></sub> is a <strong><em>polynomial-time algorithm</em></strong> if it runs in time polynomial in lg <em>a</em><sub>1</sub>, lg <em>a</em><sub>2</sub>, …, lg <em>a</em><sub><em>k</em></sub>, that is, polynomial in the lengths of its binary-encoded inputs.

<a id="b5"></a>

Most of this book considers the elementary arithmetic operations (multiplications, divisions, or computing remainders) as primitive operations that take one unit of time. Counting the number of such arithmetic operations that an algorithm performs provides a basis for making a reasonable estimate of the algorithm’s actual running time on a computer. Elementary operations can be time-consuming, however, when their inputs are large. It thus becomes appropriate to measure how many <strong><em>bit operations</em></strong> a number-theoretic algorithm requires. In this model, multiplying two <em>β</em>-bit integers by the ordinary method uses Θ(<em>β</em><sup>2</sup>) bit operations. Similarly, dividing a <em>β</em>-bit integer by a shorter integer or taking the remainder of a <em>β</em>-bit integer when divided by a shorter integer requires Θ(<em>β</em><sup>2</sup>) time by simple algorithms. (See [Exercise 31.1-12](clrs-31-1.md#b90).) Faster methods are known. For example, a simple divide-and-conquer method for multiplying two <em>β</em>-bit integers has a running time of Θ(<em>β</em><sup>lg 3</sup>), and <em>O</em>(<em>β</em> lg <em>β</em> lg lg <em>β</em>) time is possible. For practical purposes, however, the Θ(<em>β</em><sup>2</sup>) algorithm is often best, and we use this bound as a basis for our analyses. In this chapter, we’ll usually analyze algorithms in terms of both the number of arithmetic operations and the number of bit operations they require.
