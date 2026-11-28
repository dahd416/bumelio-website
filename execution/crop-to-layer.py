"""Cut an exported card down to the layer itself, dropping its baked shadow.

Figma widens an export to fit the shadow a layer casts, and bakes that shadow
against the page. Over a plain background that is invisible; over anything else
it paints an opaque patch. Cutting the export back to the layer's own shape
loses the shadow, which then goes back in CSS where it composites properly.

The shape is described in the export's own pixels: the card's centre, its size
before rotation, its corner radius and its angle. An extra circle covers a
badge that overhangs the card.

Usage:
  python3 execution/crop-to-layer.py in.png out.png SCALE CX CY W H RADIUS ANGLE \
      [BADGE_CX BADGE_CY BADGE_R]

  All geometry is given at design scale; SCALE is the export multiplier.
"""

import math
import sys

from PIL import Image, ImageDraw


def rounded_rect_mask(size, centre, box, radius, angle, badge=None, scale=1):
    mask = Image.new("L", (int(box[0] * scale) + 4, int(box[1] * scale) + 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [2, 2, mask.width - 3, mask.height - 3], radius=radius * scale, fill=255
    )
    mask = mask.rotate(angle, expand=True, resample=Image.BICUBIC)

    out = Image.new("L", size, 0)
    out.paste(
        mask,
        (
            int(centre[0] * scale - mask.width / 2),
            int(centre[1] * scale - mask.height / 2),
        ),
        mask,
    )

    if badge:
        bx, by, br = badge
        ImageDraw.Draw(out).ellipse(
            [
                (bx - br) * scale,
                (by - br) * scale,
                (bx + br) * scale,
                (by + br) * scale,
            ],
            fill=255,
        )
    return out


def crop(source, target, scale, centre, box, radius, angle, badge, keep):
    image = Image.open(source).convert("RGBA")
    mask = rounded_rect_mask(image.size, centre, box, radius, -angle, badge, scale)
    image.putalpha(mask)
    left, top = keep
    image = image.crop(
        (
            int(left * scale),
            int(top * scale),
            int((left + box[0]) * scale) if False else image.width,
            image.height,
        )
    )
    image.save(target)
    print(f"{target}: cut to the layer, {image.size[0]}x{image.size[1]}")


if __name__ == "__main__":
    a = sys.argv
    badge = (float(a[10]), float(a[11]), float(a[12])) if len(a) > 12 else None
    crop(
        a[1],
        a[2],
        float(a[3]),
        (float(a[4]), float(a[5])),
        (float(a[6]), float(a[7])),
        float(a[8]),
        float(a[9]),
        badge,
        (0, 0),
    )
