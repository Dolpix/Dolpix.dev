---
title: Building dolpix.dev
date: 2026-12-17
tag: Projects
summary: Come take a deep dive into how I designed and built this website, paint and all.
cover:
draft: false
---
Recently, I opened up my old website and was immediately washed over with a sense of nostalgia, and a very slight amount of embarrassment. Don't get me wrong, I was super proud of that first website. But my skills have improved a lot over the last 3 years, and I knew I could top it. You can still check out [my old website here](https://dolpix-profie.vercel.app).

So, how did I top it? Well, that's what this post is about. The goal was simple: build an abstract portfolio where you can explore the page for a minute or so and figure out who I am and what I do.

## Rust? Rust.

Rust is my favourite language right now, so obviously my first thought was to build the whole new site in it. I looked into [Leptos](https://leptos.dev) as my ideal way to do web dev in Rust. After a very simple test site and a dig through the process, the docs and its general structure, I decided it was a touch more complicated than a portfolio site needs. So I stuck with plain HTML, CSS and JavaScript. Good and old-fashioned.

## Finding a style

The look comes from techwear and Bungie's Marathon: its website, its in-game UI, all that bold vector work.

![Marathon's season roadmap, a big reference for the board layout](/blog/building-this-website/marathon-roadmap.jpg)

The paint is from somewhere else entirely. Back in school I did a lot of acrylic pours and loved it. When I went looking for an acrylic pour shader online, I couldn't really find a good one. So, I guess I'm making one?

![A real acrylic pour. See those cells?](/blog/building-this-website/acrylic-pour.jpg)

## How the pour works

When I looked at a real acrylic pour, I broke it down into two simple parts: the warped distortion, and the cells and bubbles.

**The warp.** First up, noise. Sample simplex noise, then use it to offset where you sample simplex noise again, so you're double sampling simplex per pixel. That gives you a really warped version of the image, and tweaking the parameters gets you all sorts of different looks.

But that doesn't look like an acrylic pour. To sell the effect, you need bubbles.

**The bubbles.** Inside the bands the simplex noise makes, I sample a Voronoi texture. Honestly, the bubbles don't look amazing, but they get the effect across well enough that I was happy with them. A proper sim could probably do better, but I didn't want to eat too much GPU and have the portfolio suffer. And if your computer can't run it, a static image gets swapped in instead.

**The sparkle.** On top of that there's some small stuff, like glitter and an iridescent sheen that moves with your mouse. It gives the whole thing an ethereal touch.

**The push.** Finally, to draw you in, there's a small simulation on top that lets you push a distortion map around with your cursor. It warps the image underneath and gives the illusion of a fluid sim, for a lot less cost. Go try it. Does it feel like fluid?

![The finished pour, shapes and all](/blog/building-this-website/pour-hero.jpg)

## Throwing things in

Flat liquid looks cool, but it's flat. So a few Three.js shapes get thrown into the pool. They float half submerged and hang over the edges of the frame, so the whole page starts to feel like a board with a little paint pool cut into it.

Probably more 3D stuff later. For now, I'm happy with these.

![The same shapes, seen from the side](/blog/building-this-website/shapes-angle.jpg)

## Why it doesn't read like a page

Have you seen Stone Librande's [One-Page Designs](https://www.youtube.com/watch?v=E9_wLks1kAg) talk from GDC 2010? He puts an entire game design on one page, and it's simple and beautiful at the same time. Marathon's site gives me that same feeling.

So this site isn't meant to be read top to bottom. It's split into little blocks that pull your eye around. You won't see everything on your first look, and that's fine. Look at whatever catches you first. Attention spans are short, so why fight it?

## What's next

Refining the design and making the UI flow a bit better. Other than that, the best way to see the rest is to go poke around.

## References

- [One-Page Designs](https://gdcvault.com/play/1012785/One-Page), Stone Librande, GDC 2010 (free on GDC Vault)
- [One Page Design Philosophy](https://www.youtube.com/watch?v=E9_wLks1kAg), the talk on YouTube
- [Bungie's art director on Marathon's look](https://www.creativebloq.com/3d/video-game-design/bungies-art-director-explains-marathons-controversial-art-style), Creative Bloq
- [Marathon art blast](https://magazine.artstation.com/2026/06/bungie-marathon-art-blast/), ArtStation Magazine
- [Domain warping](https://iquilezles.org/articles/warp), Inigo Quilez
- [Cellular noise](https://thebookofshaders.com/12/), The Book of Shaders
- [Cells in acrylic pour paintings](https://finearttutorials.com/?p=12380), Fine Art Tutorials
