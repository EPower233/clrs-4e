# Solution to Exercise 30.2-2

Source page 692 · [中文](../zh/clrs-sup-2-s-30-2-2.md) · [目录](../目录.md)

[Question](clrs-30-2.md#b92)

<a id="b0"></a>

Computing each term y<sub>k</sub>, we have

<a id="b1"></a>

- <math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>y</mi><mn>0</mn></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mn>3</mn></msubsup><mspace width=".15em"></mspace><msub><mi>a</mi><mi>j</mi></msub><mspace width=".15em"></mspace><msubsup><mi>ω</mi><mn>4</mn><mrow><mn>0</mn><mi>j</mi></mrow></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>0</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>6</mn></math>.

<a id="b2"></a>

- <math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>y</mi><mn>1</mn></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mn>3</mn></msubsup><mspace width=".15em"></mspace><msub><mi>a</mi><mi>j</mi></msub><mspace width=".15em"></mspace><msubsup><mi>ω</mi><mn>4</mn><mrow><mn>1</mn><mi>j</mi></mrow></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>0</mn><mo>+</mo><mn>1</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>1</mn></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mn>2</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>2</mn></msubsup><mo>+</mo><mn>3</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>3</mn></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>1</mn><mi>i</mi><mo>+</mo><mn>2</mn><mo>−</mo><mn>3</mn><mi>i</mi></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mo form="prefix" lspace="0" rspace="0">−</mo><mn>2</mn><mi>i</mi><mo>+</mo><mn>2</mn></math>.

<a id="b3"></a>

- <math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>y</mi><mn>2</mn></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mn>3</mn></msubsup><mspace width=".15em"></mspace><msub><mi>a</mi><mi>j</mi></msub><mspace width=".15em"></mspace><msubsup><mi>ω</mi><mn>4</mn><mrow><mn>2</mn><mi>j</mi></mrow></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>0</mn><mo>+</mo><mn>1</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>2</mn></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mn>2</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>4</mn></msubsup><mo>+</mo><mn>3</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>6</mn></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">(</mo><mo form="prefix" lspace="0" rspace="0">−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>+</mo><mn>2</mn><mo stretchy="false" lspace="0" rspace="0">(</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mn>3</mn><mo stretchy="false" lspace="0" rspace="0">(</mo><mo form="prefix" lspace="0" rspace="0">−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mo form="prefix" lspace="0" rspace="0">−</mo><mn>2</mn></math>.

<a id="b4"></a>

- <math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>y</mi><mn>3</mn></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mn>3</mn></msubsup><mspace width=".15em"></mspace><msub><mi>a</mi><mi>j</mi></msub><mspace width=".15em"></mspace><msubsup><mi>ω</mi><mn>4</mn><mrow><mn>3</mn><mi>j</mi></mrow></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>0</mn><mo>+</mo><mn>1</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>3</mn></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mn>2</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>6</mn></msubsup><mo>+</mo><mn>3</mn><mo>·</mo><msubsup><mi>w</mi><mn>4</mn><mn>9</mn></msubsup></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mo form="prefix" lspace="0" rspace="0">−</mo><mn>1</mn><mi>i</mi><mo>+</mo><mn>2</mn><mo stretchy="false" lspace="0" rspace="0">(</mo><mo form="prefix" lspace="0" rspace="0">−</mo><mn>1</mn><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>+</mo><mn>3</mn><mi>i</mi></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>2</mn><mi>i</mi><mo>−</mo><mn>2</mn></math>.

<a id="b5"></a>

Therefore, the DFT is (6, −2i + 2, −2, 2i − 2).

> 校注　原页在计算 y₁ 时把 2ω₄² 写成了 +2。由 ω₄ = i 可知 2ω₄² = −2，故 y₁ = i − 2 − 3i = −2i − 2。因此 DFT 应为 (6, −2i − 2, −2, 2i − 2)。
