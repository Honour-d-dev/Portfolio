---
layout: ../../layouts/MarkdownPostLayout.astro
title: Building a Solidity Language Server.
description: An introduction to SolRepr, the design decisions, and architecture.
pubDate: 2026-12-12
tags:
  - Solidity
  - Rust
  - Language Servers
---

This is the first in a series of posts about building [SolRepr](https://github.com/Honour-d-dev/SolRepr), a Rust-based Solidity language server. It is an overview of SolRepr, why it exists, and the ideas and constraints encountered along the way.

## Why it exists

In January 2026, when I decided to research what it would take to build a working Solidity language server, the alternatives were not great, at least for my use case. [Wake](https://github.com/ack3-ai/wake) was the best, but it crashed occasionally on large codebases and was slow (it is written in Python). The [Hardhat](https://github.com/NomicFoundation/hardhat-vscode) and [Juan Blanco](https://github.com/juanfranblanco/vscode-solidity) extensions were also good alternatives, but some features were not very reliable. My auditing process, which was more manual at the time, relied heavily on a language server for navigation, definitions, documentation, and related editor features.

To be fair, all of these projects have improved since then.

This project is an attempt to build the kind of Solidity language server I wanted to use: responsive and precise about language semantics.

## The interactive editing problem

A compiler and a language server answer different questions.

A compiler is primarily designed to transform correct source code into artifacts. A language server has to answer small, precise questions (semantic queries) about code that is often incomplete, changing, and sometimes invalid:

- What does this identifier resolve to?
- Which contract or library declared this member?
- Which overload is applicable here?
- What type does this expression have?
- Where is this symbol referenced across the workspace?
- What completions are valid after this dot?

Answering these queries requires a representation of scopes, symbols, inheritance, imports, project structure, and type information.

## Why not simply wrap solc

The simplest way to build a Solidity language server is to invoke the compiler and reuse whatever information it exposes. `solc` is the authority on compilation, and for files that already compile, wrapping it can provide useful diagnostics.

Interactive editing is different. Expressions are temporarily incomplete, imports may not resolve yet, and every keystroke invalidates only a small part of the workspace. A batch compiler is not shaped around those constraints, and compiler output is not always organized around the questions an editor actually asks.

That does not mean `solc` has no place in SolRepr. SolRepr consults `solc` for diagnostic completeness, mainly while its inference engine remains early-stage. That compiler pass runs on save, not on every edit. Interactive features do not depend on repeatedly invoking the compiler.

## Architecture at a high level

SolRepr is structured around a semantic pipeline rather than a compiler-wrapper workflow:

1. **Parsing.** Solidity source is parsed with a tree-sitter-based grammar extended to handle practical editor cases, including incomplete expressions.
2. **Workspace discovery.** Files are interpreted in the context of Foundry, Hardhat, npm dependencies, remappings, and multi-root projects.
3. **Lowering.** Syntax is lowered into a high-level intermediate representation that describes contracts, functions, variables, types, scopes, imports, and expressions.
4. **Resolution.** Names, inherited members, overloads, and project-level references are resolved against that representation.
5. **Type inference.** Expressions are assigned semantic types so editor features can reason about valid members and operations.
6. **LSP queries.** Hover, completion, diagnostics, references, rename, symbols, semantic tokens, and folding query the semantic model instead of rescanning source text ad hoc.

Because these features share the same semantic facts, improving member resolution improves completion, hover, references, and diagnostics together.

## Incrementality

Language servers are latency-sensitive. A hover request should not require reanalyzing an entire repository, and a completion request should not require a full project compilation.

SolRepr uses Salsa for incremental computation, so unchanged information can be reused while invalidated facts are recomputed. This shapes the architecture. It encourages small, explicit queries: parse this file, resolve this import, type this expression, look up this member. Once those queries are isolated, they can be cached, invalidated, tested, and composed.

Incrementality is one of the main reasons SolRepr owns the semantic pipeline rather than trying to interpret compiler output after the fact.


## Relationship to security work

SolRepr is obviously not a security tool. Its connection to security work is more immediate: review work depends on navigating and understanding systems quickly.

Better tooling reduces the friction in that process through better handling of the language semantics: what a name resolves to, which implementation is inherited, which dependency is actually used, and so on.
