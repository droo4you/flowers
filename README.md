# Pings

A little garden for someone I love.

Pings started with [William Murphy's Flowers project](https://github.com/willlllllllllllllllllllllllllllllllliam/flowers). I expanded it into a procedural Pinguicula garden and field guide for my girlfriend, with species research, collecting, and interactive planting.

**[Visit ipingyou.love](https://ipingyou.love/)**

![A bowl of procedurally drawn pings](assets/share/garden.png)

## Inside the garden

- Tap the soil to plant a ping, then tap its rosette to bloom.
- Arrange pingdoms in a cabinet and customize their bowls.
- Explore 20 Pingdex entries with procedural illustrations, reference photography, and linked research.
- Keep track of digital pings, plants owned in real life, and a wishlist with optional breeder links.
- Hear planting and bloom sounds, or mute them.
- Back up and restore your collection as a file.

The illustrations vary within each plant's preset. They are stylized studies, not an identification tool. Photographs and botanical sources are credited in the guide.

The garden saves to this browser. There are no accounts or cross-device sync. The Pingbot page describes a planned Discord bot; the bot is not live.

## Run locally

Use Node.js 18 or newer to prepare the public files and run the checks:

```sh
node tools/stage.cjs
node --test tests/*.cjs
```

The build is written to `dist/client`. Serve that directory with a static HTTP server. For example, with Python 3:

```sh
python3 -m http.server 8000 --directory dist/client
```

Open http://localhost:8000. The app uses HTML, CSS, and browser JavaScript, with no package install required for the normal build.

## Project layout

- `js/pings.js` and `js/blooms.js`: procedural drawing and growth.
- `js/ping-catalog.js`: plant profiles, visual presets, research, and photo credits.
- `js/quiet.js`, `js/cabinet.js`, and `js/ownership.js`: garden, cabinet, and collection behavior.
- `assets/reference/`: optimized reference photographs.
- `tools/public-files.cjs`: explicit list of files included in the build.
- `tests/`: planting hit areas, collection rules, ownership, audio, and backup checks.

## Credits

Thank you to **William Murphy** for [Flowers](https://github.com/willlllllllllllllllllllllllllllllllliam/flowers), the starting point for this project. His original commits remain in this fork's history. His [original README](docs/UPSTREAM_README.md) is preserved for attribution and background; the instructions above apply to Pings.

Flowers credits Creative Coderie's [video tutorial](https://www.youtube.com/watch?v=r_3D8zDci8c) and [tutorial code](https://github.com/hbyhadeel/GenArtTutorials/tree/main/Loading_Text_Files_Tutorial) as inspiration for V1, and Zancan's botanical ink work as inspiration for V2.

The original [MIT license and copyright notice](LICENSE) are preserved. Photography and other third-party materials have their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and alongside their images. Some photographs are licensed for noncommercial use only. The code license does not override those terms.

## Source and hosting

The live site is hosted through ChatGPT Sites at [ipingyou.love](https://ipingyou.love/). This repository contains the Pings source imported from the published Sites version 46, followed by the documentation in this repository. GitHub pushes do not automatically update that deployment. Future changes need to be synchronized deliberately between the source repository and the live site.
