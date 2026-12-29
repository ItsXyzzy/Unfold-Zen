# unfold for Zen

Square and colourful, to match [unfold](https://github.com/ItsXyzzy/Unfold), my bar for Hyprland. It works fine without the bar too.

<img src="images/slab.webp" alt="Zen with its tabs in one dark panel, and the tab you're on filled in pink" width="100%">

<img src="images/blocks.webp" alt="The same tabs as separate tiles, each with a coloured frame around its icon" width="100%">

## Install

You need [Zen](https://zen-browser.app) and [Sine](https://github.com/CosmoCreeper/Sine).

1. Open Sine in Zen's settings
2. Find the box for adding your own from a GitHub repo, and type `ItsXyzzy/Unfold-Zen`
3. Restart Zen

Turn off any other themes first, or they'll fight over the sidebar.

## Settings

These are next to unfold in Sine.

| Setting | What it does |
| --- | --- |
| **Tabs** | Slab puts them in one panel. Blocks gives each one a tile, with your wallpaper in between |
| **Tiles** | Smoke, glass or black, like the bar |
| **See your wallpaper through it** | Linux only. Restart Zen after changing it |
| **Turn the folding off** | New tabs and search results just appear |

Each space has its own colour, in the same order as the workspaces on the bar: pink, orange, yellow, green, blue.

## Colours from your wallpaper

If you use the bar, it writes its colours to `unfold-colours.css` in Zen's `chrome` folder, and the theme picks them up when Zen starts.

To have them change while Zen's open, turn on "Enable installing JS from unofficial sources" in Sine and restart. That's off by default for a good reason: it lets every mod you have run scripts, not just this one. The script here is [40 lines](unfold.uc.js) and only reads that one file.

To pick your own colours without the bar, make the file yourself:

```css
:root {
  --unfold-pink: #FF6B97;
  --unfold-orange: #FF8F4A;
  --unfold-yellow: #FFD23F;
  --unfold-green: #4FE0A0;
  --unfold-blue: #58B4FF;
  --unfold-violet: #B08CFF;
}
```

## If something looks off

- **It's not see-through:** turn on the wallpaper setting and restart. If Hyprland also makes your windows see-through, give Zen `opacity = "1.0 override"`, or pages will be too
- **Zen updated and something broke:** Zen moves things around a lot. Open an issue with a screenshot and your Zen version. This was made on 1.28b

GPL-3.0. The font is [Barlow](https://github.com/jpt/barlow), under the OFL.
