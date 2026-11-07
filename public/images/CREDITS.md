# Photo credits

Every photograph on this site is a real photograph downloaded from **Pexels**
and served from this repository. Nothing is hot-linked at runtime, and no
image is AI-generated.

All files are covered by the [Pexels License](https://www.pexels.com/license/):
free for commercial and non-commercial use, no permission or attribution
required. Attribution is listed here anyway so the photographers are credited,
and so a real client can re-license or swap any image later.

No image is used in more than one slot. Verified by SHA-256 — see
`scripts/optimize-images.mjs` and the duplicate check in the project README
notes.

| File | Photographer | Source | Licence |
|---|---|---|---|
| `hero/hero-main.jpg` | Manjeet Singh Yadav | https://www.pexels.com/photo/1162983/ | Pexels License |
| `services/balayage.jpg` | TONI&GUY PONDICHERRY | https://www.pexels.com/photo/17328862/ | Pexels License |
| `services/hydra-glow-facial.jpg` | Dave Garcia | https://www.pexels.com/photo/37229299/ | Pexels License |
| `services/bridal-makeup.jpg` | Sugata Banerjee | https://www.pexels.com/photo/39464998/ | Pexels License |
| `interior/collection.jpg` | Kate Filatova | https://www.pexels.com/photo/30263092/ | Pexels License |
| `interior/location.jpg` | Emirhan Sayar | https://www.pexels.com/photo/35844834/ | Pexels License |
| `gallery/hair-01.jpg` | Moose Photos | https://www.pexels.com/photo/1586999/ | Pexels License |
| `gallery/hair-02.jpg` | Daniil Kondrashin | https://www.pexels.com/photo/14615061/ | Pexels License |
| `gallery/makeup-01.jpg` | Angel Rondon | https://www.pexels.com/photo/33722921/ | Pexels License |
| `gallery/bridal-01.jpg` | SATNAM FILM | https://www.pexels.com/photo/25811178/ | Pexels License |
| `gallery/nails-01.jpg` | Polina Tankilevitch | https://www.pexels.com/photo/3738378/ | Pexels License |
| `gallery/skin-01.jpg` | Shiny Diamond | https://www.pexels.com/photo/3762758/ | Pexels License |
| `gallery/grooming-01.jpg` | Rahib Hamidov | https://www.pexels.com/photo/18503658/ | Pexels License |
| `team/riya-kapoor.jpg` | Alexander Mass | https://www.pexels.com/photo/34977337/ | Pexels License |
| `team/arjun-mehta.jpg` | Wendel Natan | https://www.pexels.com/photo/14391463/ | Pexels License |
| `team/sana-shaikh.jpg` | TONI&GUY PONDICHERRY | https://www.pexels.com/photo/20046788/ | Pexels License |
| `team/meera-iyer.jpg` | Jon Champaigne | https://www.pexels.com/photo/27953491/ | Pexels License |
| `before-after/curls-before.jpg` | John Diez | https://www.pexels.com/photo/7388975/ | Pexels License |
| `before-after/curls-after.jpg` | John Diez | https://www.pexels.com/photo/7388929/ | Pexels License |
| `og/og-image.jpg` | Suman Karmakar | https://www.pexels.com/photo/31188083/ | Pexels License |

## Notes

- **People shown are models, not staff or clients of this salon.** The site is
  a fictional portfolio demo. Before any real launch, replace the team
  portraits and the gallery with the salon's own photography.
- **The before/after pair is the weakest link.** No genuine same-person
  before-and-after of a colour service exists on Pexels under a free licence.
  `curls-before.jpg` and `curls-after.jpg` are the same client photographed by
  the same photographer in the same session, so the comparison is honest, but
  it shows a curl shape-up rather than the balayage the section originally
  advertised — the label was changed to match the photographs rather than the
  other way round. Nothing was composited, retouched or AI-generated to force
  a match.
- **Team portraits are not from one shoot.** Four matched portraits of salon
  staff do not exist as a single free-licence series. The four chosen share
  dark clothing, soft neutral or warm backgrounds and similar framing, and are
  cropped identically to 800x1000, but a real shoot would do this better.

## Re-running the pipeline

```bash
node scripts/optimize-images.mjs          # resize + compress in place
node scripts/optimize-images.mjs --check  # report only
```
