---
title: "AI Wasn’t the Dumb One. I Was."
description: One client, an “ugly” app and an hour and a half of UX taught me how much I was leaving out when I asked AI for help.
slug: ai-wasnt-the-dumb-one
section: writing
author: Axel Rodriguez
publishedAt: "2026-12-22"
language: en
type: technical-article
draft: false
translationId: ai-and-human-judgment
tags: [artificial intelligence, user experience, communication]
---

My client told me the app was ugly. So I opened up a chat with my AI agent and asked it to make the app prettier.

I swear that sounded like a good instruction at the time.

I was pretty proud of the backend. It was a thing of beauty. I could explain how the app worked under the hood, why I’d made certain decisions, and what it would take to change them. But my client took one look at the screen and found the part of my work I was least equipped to defend.

And there I was, showing off my software engineering skills in the chat.

“Make it look good.”

“Make it better.”

Better how? Prettier to whom?

If my client had asked me what I planned to change, I would’ve had to give the very answer I’d love to hear from an AI when I ask it about something it knows nothing about.

**“I don’t know. Let me look into it.”**

## Sure, that’s easy. When do you need it?

It cracks me up how much it bothers us when AI answers with absolute confidence despite missing key information. Those of us in software development can give you a delivery date before we’ve even opened the repository.

Sometimes we even believe it ourselves.

In 2002, psychologists Leonid Rozenblit and Frank Keil [asked people to rate how well they understood the workings of everyday objects](https://cogdevlab.yale.edu/sites/default/files/files/rozenblit%20%26%20keil%20%202002.pdf). Then they asked them to explain how those objects worked, step by step. When people rated themselves again, their scores went down on average.

The researchers called this the *illusion of explanatory depth*.

Try it with the zipper on your jeans. What happens inside that little piece you pull that makes the two rows of teeth lock together on the way up and come apart on the way down?

Something similar happened to me with interfaces. After using so many apps, I could tell you in seconds whether I liked one. All it took to discover the limits of my knowledge was trying to explain to my agent how to get that result.

So was I hallucinating too?

The analogy has its limits. Designing an interface someone finds ugly is different from presenting a falsehood as fact. A model that invents a scientific paper and even gives you the name of the journal is hallucinating. [Kalai and his colleagues have studied](https://openai.com/index/why-language-models-hallucinate/) how some ways of training and evaluating these models reward correct answers while giving the same score for admitting uncertainty as for getting the answer wrong. Under those conditions, guessing has its perks.

What interests me about the comparison is how easy it is to mistake a quick response for progress. How long did it take me to type “make it better”? How long did it take me to understand why it needed work?

## That little bar at the top

I decided to spend an hour and a half studying the basics of user interface design and user experience. I took notes on Hick’s law, Fitts’s law, and Jakob’s law. I started paying attention to how many decisions I was asking someone to make at once, how easy it was to tap a button with a thumb, and where someone who’d used a bunch of other apps would expect to find the menu.

Of everything I read, one principle stuck with me. Whenever possible, help people [recognize what they need instead of making them recall it](https://www.nngroup.com/articles/ten-usability-heuristics/).

Let me give you an example of why learning that vocabulary helped.

Say you’re thinking of a website you saw a few days ago. You loved how you could just make out the content behind the menu as you scrolled down the page. You open the chat and type this.

> Can you make that little bar at the top with all the section names look prettier?

You can still see that website in your head. The AI has the sentence you just typed.

Now try this.

> Give the navigation bar a minimalist redesign with a frosted glass effect (*glassmorphism*). I want the content behind the bar to look blurry and the color to change smoothly when I hover over a section.

Just knowing the name of the effect has already saved you a good chunk of time trying to describe it. But there’s a case in my notes that I find much more interesting.

On one screen in the app, the menu disappeared. The only clue about how to get back was a link that said “View site.”

View site? Where the heck am I, then?

I could’ve given that menu the most spectacular glass effect in the world. The second you opened that screen, the menu would’ve disappeared anyway.

That’s where studying a little UX started to change the questions I was asking myself. Why am I asking someone to remember how they got here? What would they need to see on the screen to find their way back?

The fix was to keep the menu visible and tell people where the link back would take them.

Here’s the funny part. I didn’t need a single technical term to ask for that change.

## What I learned in an hour and a half

I used what I’d learned to put together a way of working for my agent. That became a guide I called OS-UX, which I now use on other projects.

I went back to work on the app with **the same AI model**. This time, the client loved it.

I wish I’d measured how long it took someone to complete the same task before and after the redesign. What I have is one client’s opinion and my experience building both versions. That’s enough for me to tell you what changed on my end.

Before, if my agent gave me five design options, I could pick the one I liked best. After a little studying, I could spot a problem all five shared even if they looked completely different.

And that got me thinking.

**How much of what AI can do is limited by our own ability to explain what we want, evaluate what we get, and recognize what we still don’t know?**

Of course models make mistakes even when you give them excellent instructions. They can also take a vague request and surprise you with something you’d never have thought of. When I’m looking for ideas, I love that freedom. The trouble starts when I have something very specific in mind and expect the AI to guess which part matters to me.

I think one of the most valuable human skills to practice today is putting our thoughts into words. And writing them down has a pretty uncomfortable side effect. Sometimes, halfway through a sentence, you realize you’re not quite sure what you mean either.

That’s where I’d pause. You can even stay in the same chat.

> Something about this screen bothers me, but I can’t explain it yet. Before we change anything, help me understand what to look for. How could I tell a visual issue from a navigation problem?

Maybe ten minutes of reading will be enough to come back with a better question. Maybe you’ll discover you need someone who’s spent years doing this. Being able to tell those two situations apart is already a huge advantage.

My client could afford to say “it’s ugly.” He’d hired me to figure out why and what to do about it.

And my first great contribution to the project was translating “it’s ugly” into “make it prettier.”

**The model was the same. I was the one who needed training.**
