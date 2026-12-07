---
layout: page
title: Hamming Single-Bit Code
permalink: /digs/notes/hamming/
weight: 30
---

Hamming Code is an error correction method that involves `n` bits, which are composed of `m` message bits and `r` redundant check bits, where `n = m + r`

# Message Format
***

The message, which is composed of `n` number of bits, is numbered from left to right starting at 1 (not 0). i.e:


| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | …. |
| r1 | r2 | m1 | r3 | m2 | m3 | m4 | r4 | m5 | m6 | m7 | m8 | …. |

## Redundant Bits (Check Bits)

Redundant bits are placed at positions that have powers of 2, such as 1, 2, 4, 8, 16, 32, etc.

These are denoted as `r1`, `r2`, `r3`, `r4`, etc.

## Message Bits

Message bits are placed at all non-redundant positions and are denoted as `m1`, `m2`, `m3`, etc.


# Finding Corrupt Bits
***

To find the corrupt bit, we calculate parity bits `P1`, `P2`, `P4`, `P8`, etc.

A parity bit is `0` when the number of 1’s in the parity is even.

A parity bit is `1` when the number of 1’s in the parity is odd.

## Check P1:
***

To check P1, we check one bit starting at position 1, then skip the next. For example, with `110011010110` as our string:

?_0_1_0_0_1_ = 0 (two 1’s, even)

The question mark is our parity, which we leave unknown.

## Check P2:
***

To check P2, we do the same, but check two and skip two starting at position 2.

[]?0__10__11_ = 1 (odd 1’s)

## Check P4:
***

The same, but check four and skip four starting at position 4.

[ ]?110____0 = 0 (even 1’s)

## Check P8:
***

[ ]?0110 = 0 (even 1’s)

## Find the corrupted position:
***

To find the corrupted position, we check whether each parity matches its corresponding bit in the message.

P1 is 0, position 1 is 1 ✕

P2 is 1, position 2 is 1 ✓

P4 is 0, position 4 is 0 ✓

P8 is 0, position 8 is 1 ✕

**We now add the mismatching positions.**

1 + 8 = 9 — **position 9 is our corrupted bit.**

We now flip the bit at position 9. In this example, 0 will become 1.

`110011011110`