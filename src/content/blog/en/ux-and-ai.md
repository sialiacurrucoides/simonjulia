---
title: "UX with AI"
description: "Maybe I just haven't found the right skill, plugin or hook yet, but when it comes to user experience, I still can't let go of the AI's hand."
date: 2026-12-03
tags: ["frontend", "UX", "accessibility"]
shareImage:
  src: "/share/ux-and-ai.jpg"
  alt: "AI nails the design on desktop, not necessarily on mobile"
---
<figure class="diagram4">
  <img src="/ai-desktop-vs-mobile.webp" srcset="/ai-desktop-vs-mobile.webp 1x, /ai-desktop-vs-mobile-2x.webp 2x" alt="AI nails the design on desktop, not necessarily on mobile" width="628" height="785" fetchpriority="high" />
  <figcaption>AI solutions</figcaption>
</figure>

<br>

Wearing my product developer hat, my goal really was to move as fast as possible. I tried to collect the best skills and to fence in the codebase with high test coverage requirements, strict lint and TypeScript rules, security-checking hooks, and up-to-date CLAUDE.md and DESIGN.md files. Still, every time I handed over a bigger task, I regretted it and went back to the policy of small steps. That helped with quality and transparency, but it didn't make reviewing optional.

Here is a summary of my experiences in a few points.

<br>

## When adding a new feature, it sometimes ignores existing practice

This may be a consequence of the codebase growing. The model can't load the entire codebase into its context, and general design rules can't necessarily cover every small detail, so it sometimes creates a component again even though one already exists. On top of that, the new component sometimes looked slightly different from how it appears in another part of the app. For example, on my status selector chips, one place had a dot in front of the label and another didn't.

<br>

Ideally, the design of the whole app is finished by the time we start working, and we create every possible component before building the pages. However, if change requests come in along the way, we need to pay extra attention to keeping the new solution consistent with the earlier ones.

<br>

## It doesn't have a human eye for spacing

I have a dedicated skill for laying out spacing, yet I've run into odd solutions several times:
- padding that's too thin on one side
- both the content and the container have horizontal padding, so the horizontal and vertical spacing don't match
- at 200% zoom it doesn't scale the spacing proportionally, and the result feels cramped (I have to give it this: without the speed of AI, I'd have far less capacity left to check the 200% view.)
- one part of a list item is packed with elements while the other is empty
- getting the spacing between sections right so it supports the visual hierarchy

<br>

## It doesn't always account for human limitations

This is understandable to some extent. Of course, if I ask it to look up the latest practices in user experience, it often suggests very good solutions. Even so, my most frequent correction requests are about usability. A few examples:
- the password error should disappear once the input is valid
- the border element should have sufficient contrast
- something that only selects a filter value shouldn't look like a button
- colors shouldn't be too loud where many of them appear in one place
- the more important information should come first
- the keyboard shouldn't get in the way until it's needed (on mobile)
- it shouldn't push the user towards an action we don't aim for; we only need to make it possible
- elements of different importance shouldn't be treated the same way
- when grouping, it should consider which information matters to people

<br>

## You have to teach it to check different views

Early on, it often happened that on mobile a piece of text got cut off or overflowed, or a layout looked unnatural. Fortunately, these are mistakes that improve somewhat with feedback. That's why I have project-level memory turned on, but we can also create custom skills.

<br>

We can even leave creating the skill to it: we only describe the goal, the rules and the steps. For this, it's worth installing the official Skill Creator plugin.

```
/plugin install skill-creator@claude-plugins-official
```

<br>

## Checking accessibility

It doesn't pay attention to accessibility by default, so most of the time I point it out separately, and I have a skill for this in the frontend codebase as well.

Something that often doesn't work on the first try: TalkBack on Android. If it matters, it's pretty much unavoidable to check it manually and report back what didn't work.

<br>

## Sometimes it states something very confidently that isn't true

Maybe it's a side effect of optimizing token usage, but there were times it claimed something that was factually untrue, because instead of checking, it recalled it from an earlier context.

<br>

## Small UI fixes are sometimes faster to do by hand

To change a CSS class, it has to locate the relevant code, verify the result in a browser, and so on. In cases like this, it's faster to do it ourselves.

<br>

## Summary

This article isn't about AI not being good enough. [I wrote earlier](/en/blog/my-experiences-with-ai/) about how surprised I was by how much it improved over the past year. It was precisely its impressive performance that sometimes made my vigilance slip, and I had to realize there are still many things to watch out for. Maybe there will come a point when we no longer need to. For now, though, I don't think we should let go of the reins.
