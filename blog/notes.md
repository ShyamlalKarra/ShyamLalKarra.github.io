# Synthesis Notes

## Why does one adder use 32 ANDs and another only 15?
2026-12-20 | Circuits | adder

Two implementations in EMP compute the same 16-bit sum. Following one carry bit explains the difference.

### One bit at a time

In [EMP’s test adder](https://github.com/emp-toolkit/emp-tool/blob/main/test/ir/test_context.cpp#L16-L29), each bit position takes two input bits a and b, plus the carry c from the previous position. The sum bit is `a XOR b XOR c`. The outgoing carry is 1 if at least two of the three inputs are 1.

The test checks two cases. Both a and b are 1, or exactly one is 1 and c supplies the other. The cases are disjoint, so XOR combines them.

```python
carry = (a & b) ^ ((a ^ b) & c)
```

The [arithmetic kernel](https://github.com/emp-toolkit/emp-tool/blob/main/emp-tool/circuits/numeric_kernels.h#L40-L51) takes a different approach. Start by guessing the answer is c. That guess is wrong exactly when both other bits disagree with c. One AND gate detects this, and the outer XOR flips the guess.

```python
carry = c ^ ((a ^ c) & (b ^ c))
```

[demo]

### A complete one-bit check

This Python program checks both expressions against the mathematical definition. There are only eight cases.

```python
from itertools import product

for a, b, c in product((0, 1), repeat=3):
    expected = (a + b + c) // 2
    original = (a & b) ^ ((a ^ b) & c)
    optimized = c ^ ((a ^ c) & (b ^ c))
    assert original == optimized == expected
print("All eight cases passed")
```

Both adders start with carry zero. If their incoming carries agree at bit i, the check shows their outgoing carries agree too. Their sum bits therefore agree at every position by induction.

### Accounting for the last gate

The test loop computes sixteen carries at two AND calls each. For a sum modulo 65,536, the last carry falls outside the result. The kernel omits that carry and spends one AND on each of the remaining fifteen. These are counts of calls in the source. An actual runtime or communication comparison needs a benchmark.

My next question is whether a small program can discover the one-AND expression from the truth table alone.

## How do you compare two partially visible irises?
2026-12-20 | Private computation | iris

A toy model of masked Hamming distance shows why one unreliable bit can change a comparison.

### From an image to a circuit

In the [original World iris pipeline](https://world.org/blog/engineering/iris-recognition-inference-system), image processing turns iris texture into a bit string. Eyelashes and reflections can obscure parts of the image. A mask marks which positions can be compared reliably.

I want to understand the comparison stage. The example uses two synthetic eight-bit strings and a combined validity mask. It runs locally and illustrates the arithmetic only. It does not perform biometric recognition or run an MPC protocol.

[demo]

### Count the differences that matter

With all eight positions enabled, the example differs at positions four and seven, counting from the left. Disable position four. One difference disappears, but the denominator also changes. The distance falls from 2/8 to 1/7.

```python
def distance(a, b, valid):
    n = valid.bit_count()
    if not n:
        return None
    return ((a ^ b) & valid).bit_count() / n

a, b = 0b10110101, 0b10100111
assert distance(a, b, 0xff) == 2/8
assert distance(a, b, 0xef) == 1/7
assert distance(a, b, 0) is None
```

### Where synthesis enters

For a fixed rational threshold p/q with q positive, I can replace division with an integer comparison. For a nonempty mask, distance below p/q is equivalent to `q * differences < p * valid_count`. The circuit must allocate enough bits for both products. With no valid bits the comparison should return an explicit invalid flag.

I plan to compare population-count circuits and verify that they agree for every mask. For context, the [open-source matching implementation](https://github.com/worldcoin/mpc-uniqueness-check) describes a distributed computation. World also describes a [newer embedding-based approach](https://world.org/blog/engineering/proof-of-human-uniqueness-check). This experiment studies the earlier binary formulation.

## Can a program discover the one-AND carry?
2026-12-20 | Synthesis | synthesis

A search over 512 small expressions turns a truth table into a working circuit.

### Give the search a shape

I want a circuit that outputs 1 when at least two of a, b and c are 1. I allow one AND gate. Each input to that gate can be an XOR of any subset of the input bits. The final result can be XORed with one more subset. The empty subset means zero.

Three bits give eight subsets, so there are 8 × 8 × 8 candidate triples. Different triples can describe the same function.

### Run the search

```python
from itertools import product

def parity(mask, x):
    return (mask & x).bit_count() % 2

def candidate(i, j, k, x):
    return (parity(i, x) & parity(j, x)) ^ parity(k, x)

solutions = [
    (i, j, k) for i, j, k in product(range(8), repeat=3)
    if all(candidate(i, j, k, x) == (x.bit_count() >= 2)
           for x in range(8))
]
print(len(solutions), solutions[0])
assert (5, 6, 4) in solutions
```

### Decode a solution

The search returns six ordered triples. Assign masks 1, 2 and 4 to a, b and c. The solution (5, 6, 4) then reads as `((a ^ c) & (b ^ c)) ^ c`. It matches the carry rule in EMP.

Can we use zero ANDs? An XOR-only expression with optional constants is affine. The desired output is zero on 000 and all three single-bit inputs, forcing the constant and every coefficient to zero. That contradicts the output on 110. One AND is therefore optimal for this single output over XOR, AND and constants.

The next experiment is to search larger building blocks where enumerating all inputs becomes expensive. A solver could provide a counterexample each time a candidate fails.
