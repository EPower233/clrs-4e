# 18 B-Trees

Source pages 655–660 · [中文](../zh/clrs-18.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 第18章 B树 · 第 291 页

<a id="b0"></a>

B-trees are balanced search trees designed to work well on disk drives or other direct-access secondary storage devices. B-trees are similar to red-black trees ([Chapter 13](clrs-13.md)), but they are better at minimizing the number of operations that access disks. (We often say just “disk” instead of “disk drive.”) Many database systems use B-trees, or variants of B-trees, to store information.

<a id="b1"></a>

B-trees differ from red-black trees in that B-tree nodes may have many children, from a few to thousands. That is, the “branching factor” of a B-tree can be quite large, although it usually depends on characteristics of the disk drive used. B-trees are similar to red-black trees in that every <em>n</em>-node B-tree has height <em>O</em>(lg <em>n</em>), so that B-trees can implement many dynamic-set operations in <em>O</em>(lg <em>n</em>) time. But a B-tree has a larger branching factor than a red-black tree, so the base of the logarithm that expresses its height is larger, and hence its height can be considerably lower.

<a id="b2"></a>

B-trees generalize binary search trees in a natural manner. [Figure 18.1](clrs-18.md#b4) shows a simple B-tree. If an internal B-tree node <em>x</em> contains <em>x</em>.<em>n</em> keys, then <em>x</em> has <em>x</em>.<em>n</em> + 1 children. The keys in node <em>x</em> serve as dividing points separating the range of keys handled by <em>x</em> into <em>x</em>.<em>n</em> + 1 subranges, each handled by one child of <em>x</em>. A search for a key in a B-tree makes an (<em>x</em>.<em>n</em> + 1)-way decision based on comparisons with the <em>x</em>.<em>n</em> keys stored at node <em>x</em>. An internal node contains pointers to its children, but a leaf node does not.

<a id="b3"></a>

[Section 18.1](clrs-18-1.md) gives a precise definition of B-trees and proves that the height of a B-tree grows only logarithmically with the number of nodes it contains. [Section 18.2](clrs-18-2.md) describes how to search for a key and insert a key into a B-tree, and [Section 18.3](clrs-18-3.md) discusses deletion. Before proceeding, however, we need to ask why we evaluate data structures designed to work on a disk drive differently from data structures designed to work in main random-access memory.

<a id="b4"></a>

![Figure 18.1 A B-tree whose keys are the consonants of English. An internal node x conta…](../../assets/clrs/i10253.jpg)

<a id="b5"></a>

<strong>[Figure 18.1](clrs-18.md#b4)</strong> A B-tree whose keys are the consonants of English. An internal node <em>x</em> containing <em>x</em>.<em>n</em> keys has <em>x</em>.<em>n</em> + 1 children. All leaves are at the same depth in the tree. The blue nodes are examined in a search for the letter <em>R</em>.

<a id="b6"></a>

### Data structures on secondary storage

<a id="b7"></a>

Computer systems take advantage of various technologies that provide memory capacity. The <strong><em>main memory</em></strong> of a computer system normally consists of silicon memory chips. This technology is typically more than an order of magnitude more expensive per bit stored than magnetic storage technology, such as tapes or disk drives. Most computer systems also have <strong><em>secondary storage</em></strong> based on solid-state drives (SSDs) or magnetic disk drives. The amount of such secondary storage often exceeds the amount of primary memory by one to two orders of magnitude. SSDs have faster access times than magnetic disk drives, which are mechanical devices. In recent years, SSD capacities have increased while their prices have decreased. Magnetic disk drives typically have much higher capacities than SSDs, and they remain a more cost-effective means for storing massive amounts of information. Disk drives that store several terabytes[<sup>1</sup>](clrs-18-notes.md#b3) can be found for under $100.

<a id="b8"></a>

[Figure 18.2](clrs-18.md#b10) shows a typical disk drive. The drive consists of one or more <strong><em>platters</em></strong>, which rotate at a constant speed around a common <strong><em>spindle</em></strong>. A magnetizable material covers the surface of each platter. The drive reads and writes each platter by a <strong><em>head</em></strong> at the end of an <strong><em>arm</em></strong>. The arms can move their heads toward or away from the spindle. The surface that passes underneath a given head when it is stationary is called a <strong><em>track</em></strong>.

<a id="b9"></a>

Although disk drives are cheaper and have higher capacity than main memory, they are much, much slower because they have moving mechanical parts. The mechanical motion has two components: platter rotation and arm movement. As of this writing, commodity disk drives rotate at speeds of 5400–15,000 revolutions per minute (RPM). Typical speeds are 15,000 RPM in server-grade drives, 7200 RPM in drives for desktops, and 5400 RPM in drives for laptops. Although 7200 RPM may seem fast, one rotation takes 8.33 milliseconds, which is over 5 orders of magnitude longer than the 50 nanosecond access times (more or less) commonly found for main memory. In other words, if a computer waits a full rotation for a particular item to come under the read/write head, it could access main memory more than 100,000 times during that span. The average wait is only half a rotation, but still, the difference in access times for main memory compared with disk drives is enormous. Moving the arms also takes some time. As of this writing, average access times for commodity disk drives are around 4 milliseconds.

<a id="b10"></a>

![Figure 18.2 A typical magnetic disk drive. It consists of one or more platters covered …](../../assets/clrs/i10263.jpg)

<a id="b11"></a>

<strong>[Figure 18.2](clrs-18.md#b10)</strong> A typical magnetic disk drive. It consists of one or more platters covered with a magnetizable material (two platters are shown here) that rotate around a spindle. Each platter is read and written with a head, shown in red, at the end of an arm. Arms rotate around a common pivot axis. A track, drawn in blue, is the surface that passes beneath the read/write head when the head is stationary.

<a id="b12"></a>

In order to amortize the time spent waiting for mechanical movements, also known as <strong><em>latency</em></strong>, disk drives access not just one item but several at a time. Information is divided into a number of equal-sized <strong><em>blocks</em></strong> of bits that appear consecutively within tracks, and each disk read or write is of one or more entire blocks.[<sup>2</sup>](clrs-18-notes.md#b4) Typical disk drives have block sizes running from 512 to 4096 bytes. Once the read/write head is positioned correctly and the platter has rotated to the beginning of the desired block, reading or writing a magnetic disk drive is entirely electronic (aside from the rotation of the platter), and the disk drive can quickly read or write large amounts of data.

<a id="b13"></a>

Often, accessing a block of information and reading it from a disk drive takes longer than processing all the information read. For this reason, in this chapter we’ll look separately at the two principal components of the running time:

<a id="b14"></a>

- the number of disk accesses, and

<a id="b15"></a>

- the CPU (computing) time.

<a id="b16"></a>

We measure the number of disk accesses in terms of the number of blocks of information that need to be read from or written to the disk drive. Although disk-access time is not constant—it depends on the distance between the current track and the desired track and also on the initial rotational position of the platters—the number of blocks read or written provides a good first-order approximation of the total time spent accessing the disk drive.

<a id="b17"></a>

In a typical B-tree application, the amount of data handled is so large that all the data do not fit into main memory at once. The B-tree algorithms copy selected blocks from disk into main memory as needed and write back onto disk the blocks that have changed. B-tree algorithms keep only a constant number of blocks in main memory at any time, and thus the size of main memory does not limit the size of B-trees that can be handled.

<a id="b18"></a>

B-tree procedures need to be able to read information from disk into main memory and write information from main memory to disk. Consider some object <em>x</em>. If <em>x</em> is currently in the computer’s main memory, then the code can refer to the attributes of <em>x</em> as usual: <em>x</em>.<em>key</em>, for example. If <em>x</em> resides on disk, however, then the procedure must perform the operation DISK-READ(<em>x</em>) to read the block containing object <em>x</em> into main memory before it can refer to <em>x</em>’s attributes. (Assume that if <em>x</em> is already in main memory, then DISK-READ(<em>x</em>) requires no disk accesses: it is a “no-op.”) Similarly, procedures call DISK-WRITE(<em>x</em>) to save any changes that have been made to the attributes of object <em>x</em> by writing to disk the block containing <em>x</em>. Thus, the typical pattern for working with an object is as follows:

<a id="b19"></a>

```
x = a pointer to some object
DISK-READ(x)
operations that access and/or modify the attributes of x
DISK-WRITE(x)  // omitted if no attributes of x were changed
other operations that access but do not modify attributes of x
```

<a id="b20"></a>

The system can keep only a limited number of blocks in main memory at any one time. Our B-tree algorithms assume that the system automatically flushes from main memory blocks that are no longer in use.

<a id="b21"></a>

Since in most systems the running time of a B-tree algorithm depends primarily on the number of DISK-READ and DISK-WRITE operations it performs, we typically want each of these operations to read or write as much information as possible. Thus, a B-tree node is usually as large as a whole disk block, and this size limits the number of children a B-tree node can have.

<a id="b22"></a>

![Figure 18.3 A B-tree of height 2 containing over one billion keys. Shown inside each no…](../../assets/clrs/i10269.jpg)

<a id="b23"></a>

<strong>[Figure 18.3](clrs-18.md#b22)</strong> A B-tree of height 2 containing over one billion keys. Shown inside each node <em>x</em> is <em>x</em>.<em>n</em>, the number of keys in <em>x</em>. Each internal node and leaf contains 1000 keys. This B-tree has 1001 nodes at depth 1 and over one million leaves at depth 2.

<a id="b24"></a>

Large B-trees stored on disk drives often have branching factors between 50 and 2000, depending on the size of a key relative to the size of a block. A large branching factor dramatically reduces both the height of the tree and the number of disk accesses required to find any key. [Figure 18.3](clrs-18.md#b22) shows a B-tree with a branching factor of 1001 and height 2 that can store over one billion keys. Nevertheless, if the root node is kept permanently in main memory, at most two disk accesses suffice to find any key in this tree.
