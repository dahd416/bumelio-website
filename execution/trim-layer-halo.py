"""Take the pale rim off a layer that was exported over the page.

Figma bakes whatever sits behind a node into its export.
`strip-figma-background.py` clears the flat background, but the pixels where
the drawing met that background are a blend of the two and they survive fully
opaque: a rim a pixel or two wide, far lighter than anything in the artwork.

Alone on the page the rim is invisible. Over another layer it is a bright
hairline — the thumb laid on the hand showed its whole outline as a scratch.

The rim is removed rather than repainted: the layer underneath carries the same
drawing, so what is taken off comes straight back when they are stacked. Ring 0
of the thumb averaged 226 in brightness against 156 for the skin two pixels in,
which is what "a pixel or two" means in practice — measure before choosing.

Usage:  python3 execution/trim-layer-halo.py in.png out.png [RINGS]
"""

import sys

from PIL import Image


def trim(image, rings):
    alpha = image.getchannel("A").load()
    width, height = image.size
    doomed = set()

    for _ in range(rings):
        ring = set()
        for y in range(height):
            for x in range(width):
                if alpha[x, y] < 128 or (x, y) in doomed:
                    continue
                for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    outside = not (0 <= nx < width and 0 <= ny < height)
                    if outside or alpha[nx, ny] < 128 or (nx, ny) in doomed:
                        ring.add((x, y))
                        break
        doomed |= ring

    pixels = image.load()
    for x, y in doomed:
        r, g, b, _ = pixels[x, y]
        pixels[x, y] = (r, g, b, 0)
    return len(doomed)


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    source, target = sys.argv[1], sys.argv[2]
    rings = int(sys.argv[3]) if len(sys.argv) > 3 else 2

    image = Image.open(source).convert("RGBA")
    removed = trim(image, rings)
    image.save(target)
    print(f"{source} -> {target}: {removed} px of rim removed ({rings} rings)")


if __name__ == "__main__":
    main()
