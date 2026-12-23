# Jingjing · DSH Wallpaper Engine Extension

English | [中文](README.md)

v0.2.5. A clean background and native interactive companion view, with a translucent vertical menu and settings-aware controls.

**Download and build the original wallpaper, then install the DSH Wallpaper Engine plugin before installing this extension.**

## Prerequisites

| Component | Requirement |
|---|---|
| Node.js | >=22.12.0 |
| DSH | A host compatible with the main plugin's 0.1 / 0.2 / 0.3 kernel support; locally tested on the 0.2 line |
| Main plugin | `dsh-plugin-wallpaper-engine >=1.5.4` (peer dependency); enable its main and media bridge components |
| Wallpaper | Download and build [deepseek-companion-wallpaper](https://github.com/fjdsjd/deepseek-companion-wallpaper); tested with 1.4.4 |

## Installation

1. Download the original wallpaper. Run `npm ci` and `npm run build` in its source directory. Keep the entire resulting `dist` folder.
2. Install the main plugin:

```powershell
dsh plugin --profile desktop add dsh-plugin-wallpaper-engine
```

3. In this repository, prepare the assets from your own local wallpaper build and install the extension (replace paths):

```powershell
npm run prepare:wallpaper -- "D:/wallpapers/deepseek-companion-wallpaper/dist"
npm run check
npm pack --pack-destination "C:/Users/YOUR_NAME/dsh-plugins"
dsh plugin --profile desktop add "C:/Users/YOUR_NAME/dsh-plugins/dsh-plugin-wallpaper-engine-jingjing-0.2.5.tgz"
```

The preparation script copies your local wallpaper and adds the adapter. This repository does not contain upstream media assets. Keep the installed tarball in a permanent plugin directory because the profile retains a `file:` reference. Save your work and restart DSH if hot loading does not occur. Wallpaper Engine itself does not need to run in the background; this extension targets the DSH window, not the Windows desktop.

## Usage

Choose “鲸鲸 · 清爽背景（扩展包）” in the wallpaper library. A small whale button appears only while a supported Jingjing wallpaper is selected. Click it to enter immersion and interact using native mouse input: head strokes, cheek drags and the original emotional transitions.

The vertical menu stays open and provides return, text visibility, feeding, study/rest, hug and settings actions. Opening settings hides the menu; closing settings restores it. Escape closes settings first, then returns to the workspace. Immersion covers the workspace without closing sessions or stopping tasks.

## Limitations

After the first immersive entry, the workspace background and immersive view share the same instance. Study timers and feeding progress continue across view changes. Selecting another wallpaper pauses and hides it; selecting Jingjing again resumes it. System music bridging is not implemented. Immersion settings last only for the current instance. Voice playback is subject to browser autoplay rules. Main-plugin layer hooks and inventory interfaces may require updates if upstream changes them. Disabling the extension cleans up its UI and local asset server; its copied wallpaper-library project remains.

## License

Extension code is MIT. Upstream images, generated voices and fonts retain their separate terms. See [THIRD_PARTY.md](THIRD_PARTY.md). Public bundled-media releases are not provided by this repository.
