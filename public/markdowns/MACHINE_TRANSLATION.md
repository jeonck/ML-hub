# Machine Translation

## Introduction

Machine translation (MT) is a sub-field of computational linguistics that investigates the use of software to translate text or speech from one language to another.

## Approaches to Machine Translation

There are several approaches to machine translation:

- **Rule-based Machine Translation (RBMT):** This approach uses a set of grammatical rules and a bilingual dictionary to translate text. RBMT systems are expensive to build and maintain, and they are not very good at handling ambiguity.
- **Statistical Machine Translation (SMT):** This approach uses statistical models to learn how to translate text. SMT systems are trained on a large corpus of parallel text (text that has been translated by a human). SMT systems are much better at handling ambiguity than RBMT systems, but they can still make mistakes.
- **Neural Machine Translation (NMT):** This is the current state-of-the-art in machine translation. NMT systems use a large neural network to learn how to translate text. NMT systems are even better at handling ambiguity than SMT systems, and they can produce more fluent translations.

## Neural Machine Translation (NMT)

NMT models are typically based on an encoder-decoder architecture. The encoder reads the source sentence and encodes it into a vector representation. The decoder then takes the vector representation and generates the target sentence.

One of the key innovations in NMT is the use of an **attention mechanism**. The attention mechanism allows the decoder to focus on different parts of the source sentence when it is generating the target sentence. This helps the model to produce more accurate and fluent translations.

## Evaluating Machine Translation

There are several metrics for evaluating the quality of machine translation, including:

- **BLEU (Bilingual Evaluation Understudy):** This is a popular metric that measures the similarity between the machine translation and one or more human translations.
- **METEOR (Metric for Evaluation of Translation with Explicit ORdering):** This metric is similar to BLEU, but it also takes into account the order of the words.
- **TER (Translation Edit Rate):** This metric measures the number of edits that are required to transform the machine translation into a human translation.
