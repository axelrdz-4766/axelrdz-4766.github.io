---
title: Agentic Wallet and the problem of shopping in a conversation
description: A store where you can discover products, compare options, and place orders through your own AI agent.
slug: agentic-wallet
section: projects
projectTitle: Agentic Wallet
author: Axel Rodriguez
publishedAt: "2026-12-15"
language: en
type: case-study
draft: false
translationId: agentic-wallet
tags: [MCP, CoDi, artificial intelligence]
relatedRepository: https://github.com/axelrdz-4766/agentic-wallet
---

“Buy the second one.”

Of all the instructions the system could receive, this was one of the most interesting to me while I was building Agentic Wallet.

To someone who just saw three products on a screen, the instruction is quite precise. To the store, the second product depends on what the agent showed that person, in what order, and at what point in the conversation. If I query the catalog again a few seconds later, the price may have changed or the product may have sold out.

How do I preserve exactly what the person decided to buy?

I started building Agentic Wallet during Hackatón México 2026 to explore what would happen if the buyer’s own AI agent served as the interface to a store.

I wanted someone to be able to use a single conversation to figure out what they needed, compare products, place an order, and check its status. Once the store was connected, the only reason to leave the chat would be to authorize the payment in their banking app.

## Building a store without an interface of its own

When I develop a system, I usually think about what the interface needs to show and which operations the backend should support. This time, the interface could change depending on the agent each person used.

I kept the usual responsibilities of a store. The server manages the catalog, stock, prices, orders, and payments. I used the Model Context Protocol (MCP) to let different agents access that information and act on it.

In one of the first tests, I asked for a wireless mouse recommendation. At the time, the entire catalog consisted of three mice. The agent showed me all three and explained that only one met my requirements.

<figure class="article-image">
  <a href="/images/agentic-wallet/claude.png"><img src="/images/agentic-wallet/claude.png" width="863" height="748" loading="lazy" decoding="async" alt="Claude shows three mice and recommends the Logitech G305, the only wireless model in the original catalog."></a>
  <figcaption>An early version of the catalog in Claude. The conversation is in Spanish and the store is in simulation mode.</figcaption>
</figure>

## What it means to choose

In that screenshot, “the second one” is the Razer. If I then tell the agent I prefer the lightest model, it has a reason to put the HyperX first. Now imagine I say, “Actually, buy the second one from the list you showed me at the beginning.”

Each option carries an offer ID and the amount the buyer saw. The agent retrieves the offer from that earlier response and the store checks the price, stock, and budget again. If the price has changed, the store returns a new quote for the buyer to consider.

There’s an important limit here. If the agent loses track of the conversation, the server can check that an offer is still valid, but it can’t guess which of the two lists I meant. In that case, I’d rather the agent ask me.

## How much should an agent decide?

As I worked on the project, another question came up. How much autonomy should an agent have over our money?

I could let it search, compare, recommend, and prepare a purchase. I could also set a budget and limit how much it could request in a single transaction. I decided to keep financial authorization somewhere the buyer already knew. Their bank.

When the agent requests a purchase, the store reserves the amount against a test budget and sends a payment request through CoDi, a payment system in Mexico. The buyer gets a notification on their phone, reviews the transaction, and decides whether to authorize it. The money stays in their account until they agree to pay.

Back in the chat, the buyer can simply ask, “Did it go through?” The agent looks up the original order number. The store confirms the order once it has verified the authenticity of the payment notification and matched the transaction and amount.

## What I learned building it

One of the biggest differences between tests came up before anyone chose a product. In Claude, I could add the server address, authorize the connection, and browse the catalog. In another test, on a free ChatGPT account, the connector appeared active but the conversation still had no access to the store’s tools.

I’d spent quite a bit of time making it possible to buy something in a few words. For that person, the hard part was getting to the point where those words would work.

It made me wonder how much of the experience depends on the software we build and how much depends on the environment people use to reach it. It also left me with a question that goes beyond this project. If we can build a store that works without shoppers ever having to visit, who will we design the stores of the future for?

[Watch a purchase in 59 seconds (in Spanish)](https://youtu.be/HsCpH1Hl_gs) · [Read “What if the next generation of stores had no websites?”](/writing/the-future-of-commerce/)
