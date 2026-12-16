---
title: Example breakdown, delete me
date: 2026-12-10
tag: Breakdowns
summary: Another local-only draft so the list has something in it. Shows code blocks and numbered steps.
cover:
draft: true
---
Breakdowns can go deep into code. Fenced code blocks keep their spacing:

```rust
fn spawn_chunk(mut commands: Commands, pos: IVec3) {
    commands.spawn((Chunk::new(pos), Transform::from_translation(pos.as_vec3() * 32.0)));
}
```

Numbered steps work too:

1. Sample the noise
2. Build the mesh
3. Hand it to the GPU

Inline `code`, *italics* and [links](https://github.com/Dolpix) all work inside paragraphs.
