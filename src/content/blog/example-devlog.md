---
title: Example devlog, delete me
date: 2026-12-16
tag: Thoughts
summary: A draft that only shows while running vite locally. Copy this file to start a real post.
cover:
draft: true
---
This is a **draft** post. It shows up on `localhost:5173` but never on the live site, because of `draft: true` at the top.

## Writing a post

Make a new `.md` file in `src/content/blog/`. The file name becomes the link, so `trail-warden-terrain.md` lives at `/blog/?post=trail-warden-terrain`.

The bit between the `---` lines at the top sets things up:

- **title** is the big heading
- **date** is `YYYY-MM-DD`, newest posts go first
- **tag** is `Devlog` or `Breakdown`
- **summary** is the one-liner under the title
- **cover** is an image path like `/blog/my-post/cover.jpg` (leave it empty for a blank frame)

## Images

Put images in `public/blog/` and point at them. An image with an empty path shows as a blank frame, handy while drafting.

![Caption goes here, under the frame]()

> Quotes look like this. Good for a hot take or a playtester quote.

---

That's it. Delete this file once there's a real post.
