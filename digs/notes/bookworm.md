---
layout: page
title: Bookworm Concepts
permalink: /digs/notes/bookworm/
weight: 50
---

Bookworm concepts are theoretical components of the module that have been and will be assessed during the exam. These concepts are directly related to the physical implementation of digital circuits, though they are assessed through your theoretical and general understanding of *how* the physical implementation works. There are also some aspects that are purely theoretical and not physically assessed in SCC.131, such as the von Neumann and Harvard CPU architectures.
> Every single one of the below have been assessed in previous exams. They are easy marks to gain but hurtful to lose. Do not focus on memorization, you will overload your brain and forget. You must understand the concepts and *why* they exist.

## Data Representation & Arithmetic

- **Comparing Strings with ASCII:** The ASCII representation of letters maps the English alphabet sequentially to numerical values. This is highly useful for comparing strings, as you only need to compare their underlying binary/decimal representations to determine alphabetical order. For example, `CAP` (67 65 80) evaluates as mathematically lower than `CUP` (67 85 80), making sorting trivial.

- **Arithmetic Overflow:** Overflow occurs when you try to store a number that is too large for the available number of bits. For example, using a 4-bit system, the maximum unsigned value is 15 (`1111₂`). If you try to store decimal 20, it requires five bits (`10100₂`), causing the leftmost (most significant) bit to overflow the 4-bit storage and trigger an error.

- **Two's Complement vs. Excess 𝑛 (Representation of Zero):** In Two's complement, zero is always represented by all 0s in binary. In Excess 𝑛, zero is represented by the binary representation of 𝑛 (the bias).

- **Two's Complement vs. Excess 𝑛 (Ordering):** Excess 𝑛 maintains the standard numerical ordering of binary numbers, simply shifting all values by 𝑛. Two's complement does not maintain this ordering because the Most Significant Bit (MSB) acts as a negative weight, meaning negative numbers begin with 1 and positive numbers begin with 0.

- **Floating-Point Inaccuracy:** Real-valued decimal fractions (like 0.1, 0.2, 0.03) cannot always be represented accurately in binary floating-point formats5. Consequently, an equality check like `if (0.1 + 0.2 == 0.3)` might fail because rounding errors cause the internal representation to be something like `0.10000001`.

- **IEEE 754 Normalisation:** The mantissa in IEEE 754 is normalised to a `1.xxx...` format. Because the leading bit is always `1`, it is left implicit and not stored, saving 1 bit of memory.


## Digital Logic & Circuits

- **Half Adder vs. Full Adder:** A half adder adds two bits together but does not account for a carry-in bit8. A full adder adds three bits (the two input bits plus a carry-in bit). We typically use full adders in arithmetic circuits because they can be chained together in sequence to add numbers of any bit-length.

- **Arithmetic vs. Logical Shift:** A logical shift moves all bits left or right, shifting `0`s into the empty spaces. An arithmetic shift performs the same action but preserves the sign bit (the MSB), meaning it can be used to multiply or divide both positive and negative integers in Two's complement.

- **Universal Gates:** NAND and NOR gates are considered "universal" because any binary logic circuit can be built entirely using only NAND gates or only NOR gates.

- **Race Conditions & Consensus Terms:** Race conditions occur when a circuit's output depends on the unpredictable timing of uncontrollable events (e.g., the slight delay of a signal passing through a NOT gate). They are resolved by adding extra, redundant logic gates known as "Consensus Terms".

- **Don't Cares:** In truth tables, some input combinations might never occur, so we "don't care" what the output is. This gives the designer an extra degree of freedom to group these terms in a Karnaugh map, further minimizing the circuit.


## Computer Architectures & Hardware

- **Von Neumann vs. Harvard Architecture:** The Von Neumann architecture is a stored-program computer where both data and instructions share the same memory and buses, creating a bottleneck. The Harvard architecture uses separate memory and buses for instructions and data, allowing parallel access and faster execution.

- **RISC vs. CISC:** RISC (Reduced Instruction Set Computer) processors use a small, simple set of instructions where each typically takes 1 clock cycle to execute, and all operands are in registers. CISC (Complex Instruction Set Computer) processors use many complex instructions that take multiple cycles to execute, designed to ease the burden on the programmer.

- **Self-Modifying Code:** Code that modifies its own instructions during execution (useful for JIT compilers or obfuscating licenses). It is strictly forbidden by pure Harvard architectures (where instruction memory is separate/read-only) and runs slowly on modern pipelined CPUs because it invalidates preloaded upcoming instructions.


## MIPS Assembly Directives

- **.text**: Signals to the assembler that the following code should be loaded into the user code (text) segment of memory.

- **.data**: Indicates that the following items should be stored in the user data segment of memory.

- **.globl**: Declares a label as global, making it available to be referenced outside of the current file.
> ***NB:** The directive is `.globl` and not `.global`. However, `.global` is an **alias** for `.globl`. You should already know the difference between an alias and its original.*

- **.ktext**: Indicates that the following code should be placed in the kernel code section in memory, typically used for OS interrupt handlers.


## Memory Management

- **Internal vs. External Fragmentation:**
  - **Internal Fragmentation:** Occurs in fixed-size allocation schemes where a process is given a block larger than it requested, wasting the space *inside* the allocated block. An example scheme that suffers from this is the *Buddy Scheme*.

  - **External Fragmentation:** Occurs in variable-size allocation schemes where free memory is scattered in holes too small to satisfy new requests, even if the total free space is sufficient. An example scheme that suffers from this is *Worst-Fit (or First/Next/Best fit)*.

- **Base-and-Bound vs. Segmentation:** Base-and-bound translates addresses by loading a process into a contiguous chunk of physical memory, using a 'base' starting address and a 'bound' size limit. Segmentation divides memory into variable-sized logical units (e.g., code, stack, data) that do not need to be contiguous in physical memory.

- **malloc vs. calloc:** `malloc` dynamically allocates memory on the heap but leaves the memory uninitialized, whereas `calloc` dynamically allocates memory and initializes all the bits to zero.

- **Static vs. Dynamic Memory:** Dynamic memory (DRAM) uses capacitors that slowly leak charge, requiring constant refreshing; it is cheap but slower (used for Main Memory). Static memory (SRAM) uses flip-flops, does not require refreshing, and is very fast but expensive (used for CPU Registers and Cache).

- **Caching & Locality:** Caching stores copies of data in faster memory. It exploits **Temporal Locality** (recently referenced items are likely to be needed again soon) and **Spatial Locality** (referenced items tend to be clustered together).


## Operating Systems & Concurrency

- **Process Control Block (PCB):** A data structure used by the OS during context switches to store a process's state, including contents of registers, memory map, PID, and open file descriptors.

- **Deadlock vs. Livelock:** Deadlock occurs when multiple threads are completely stuck waiting for each other to release resources, forming a circular wait. Livelock occurs when threads are technically still executing and performing computation, but their interactions prevent them from making any actual progress.

- **Atomic Operations (`ll` and `sc`):** In MIPS, `ll` (load linked) loads a word from memory and sets a hardware flag linking the memory to the register. `sc` (store conditional) stores a word to that address only if the memory has not been altered by another process. Together, they perform an atomic read-modify-write operation, allowing programmers to safely build concurrent locks and semaphores.

- **Starvation and Aging:** In priority-based CPU scheduling, starvation occurs when a continuous stream of high-priority jobs prevents a low-priority job from ever getting CPU time. This is prevented using "aging," a technique where the OS gradually increases the priority of a job the longer it waits.


## Reliability & Error Checking

- **Parity Bits:** A simple error-detection code that checks if there is an even or odd number of `1`s in a bitstring. It can detect if a single bit flips, but cannot identify *which* bit flipped, nor can it detect if two bits flip.

- **Hamming Code:** An advanced error-detection and correction code that combines message bits with redundant check bits placed at powers of two. It is capable of both detecting and correcting a single flipped bit.