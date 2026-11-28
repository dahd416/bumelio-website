"""Strip the page background from artwork exported out of Figma.

Figma bakes whatever sits behind a node into its export, so a mockup that looks
fine on a plain card shows up inside an opaque rectangle over the arc drawn
behind it.

Deleting "every pixel of that colour" does not work: the same colour usually
appears inside the artwork too. Three passes instead:

1. Flood fill from the image edges: only background-coloured pixels connected
   to the border count as background.
2. Large enclosed blobs, told apart by area: a highlight is a few hundred
   pixels, a trapped gap is tens of thousands.
3. A two pixel feather, applied only where a pixel touches the background, so
   detail inside the artwork does not thin out.

Pass 2 is wrong for artwork that is itself the background colour — a white card
on a white page is one big enclosed blob and would be erased. Pass `keep` to
skip it and clear only what the border can reach.

The background colour is read from a corner unless one is given. Any drop
shadow the node carried is lost with it — put it back in CSS.

Usage:  python3 execution/strip-figma-background.py in.png out.png [#rrggbb] [keep]
"""

import sys

import numpy as np
from PIL import Image
from scipy import ndimage

TOLERANCE = 12  # per-channel distance that still counts as background
MIN_AREA = 4000  # highlights are hundreds of pixels; trapped gaps, thousands


def grow(mask):
    out = mask.copy()
    out[1:, :] |= mask[:-1, :]
    out[:-1, :] |= mask[1:, :]
    out[:, 1:] |= mask[:, :-1]
    out[:, :-1] |= mask[:, 1:]
    return out


def big_blobs(mask):
    labels, count = ndimage.label(mask)
    if not count:
        return np.zeros_like(mask)
    areas = ndimage.sum(mask, labels, range(1, count + 1))
    keep = np.zeros(count + 1, dtype=bool)
    keep[1:] = areas >= MIN_AREA
    return keep[labels]


def strip_background(source, target, background=None, keep_enclosed=False):
    image = Image.open(source).convert("RGBA")
    pixels = np.array(image)
    rgb = pixels[:, :, :3].astype(np.int16)

    if background is None:
        corners = [rgb[0, 0], rgb[0, -1], rgb[-1, 0], rgb[-1, -1]]
        background = np.median(np.stack(corners), axis=0)
    background = np.asarray(background, dtype=np.int16)

    same = np.all(np.abs(rgb - background) <= TOLERANCE, axis=2)

    # Pass 1: only what the border can reach.
    edges = np.zeros_like(same)
    edges[0, :] = edges[-1, :] = True
    edges[:, 0] = edges[:, -1] = True
    labels, count = ndimage.label(same)
    touching = set(labels[edges & same].tolist())
    touching.discard(0)
    reachable = np.isin(labels, list(touching)) if touching else np.zeros_like(same)

    # Pass 2: gaps the artwork encloses.
    enclosed = (
        np.zeros_like(same) if keep_enclosed else big_blobs(same & ~reachable)
    )

    dead = reachable | enclosed
    pixels[dead, 3] = 0

    # Pass 3: feather, only where a pixel meets the background.
    border = grow(grow(dead)) & ~dead & same
    pixels[border, 3] = pixels[border, 3] // 3

    Image.fromarray(pixels).save(target)
    print(f"{target}: {int(dead.sum())} background pixels cleared")


if __name__ == "__main__":
    colour = None
    if len(sys.argv) > 3 and sys.argv[3] != "keep":
        hexcode = sys.argv[3].lstrip("#")
        colour = [int(hexcode[i : i + 2], 16) for i in (0, 2, 4)]
    strip_background(sys.argv[1], sys.argv[2], colour, "keep" in sys.argv)
