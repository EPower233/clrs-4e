# Solution to Exercise 35.3-1

Source page 736 · [中文](../zh/clrs-sup-2-s-35-3-1.md) · [目录](../目录.md)

[Question](clrs-35-3.md#b32)

<a id="b0"></a>

Repeatedly select the first word with the most undiscovered letters. First, add `thread` to 𝓒, since it has six undiscovered letters. Now, the letters `t`, `h`, `r`, `e`, `a`, and `d` have been found, so look for the next word with the most letters aside from these six letters. The first word (in alphabetical order) with the most undiscovered letters (three) is `lost`, so add it to 𝓒. Next add `drain`, and finally add `shun`, for a complete set cover 𝓒 = {`thread`, `lost`, `drain`, `shun`}.
