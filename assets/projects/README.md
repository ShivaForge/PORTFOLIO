# Project render folders

Each active project folder contains the image slots registered for its gallery. Most projects have four slots; Mocha Wood currently has seven images and Male Character 01 has five uploaded JPEGs. The `female-01/` files are retained but no longer have an active gallery. Known renders and videos are referenced directly without changing their contents. Missing renders in other galleries are real blank PNGs or JPEGs in slightly different dark navy shades so the 3D preview can already animate.

```text
assets/projects/
├── mocha-wood/
├── gta-6/
├── environment/
│   ├── forest/
│   ├── rain-night/
│   └── alcatraz/
├── characters/
│   ├── male-01/
│   ├── male-02/
│   └── female-01/  (archived; no active gallery)
├── gameplay/
└── unreal-vfx/
```

## Replace a blank with your render — no code or Supabase needed

1. Open the appropriate folder on GitHub. Its own `README.md` lists the exact filenames and gallery link.
2. Export your image with the same **filename and extension**, for example `render-02.png`. Use an actual PNG for `.png` and an actual JPEG for `.jpg`; do not only rename an extension.
3. In that folder choose **Add file → Upload files** and upload the replacement.
4. Commit to `main`. Wait for **Actions → pages build and deployment** to complete successfully.
5. Refresh your portfolio. That slot changes in both the homepage's animated project preview and the independent gallery. Keep uppercase/lowercase exactly the same.

Replace one or all registered slots whenever you are ready. Leave the others blank until you have renders. Mocha Wood's current gallery uses `render-01.jpeg`, `render-02.jpeg`, `render-03.png`, `render-05.png`, `0044.png`, `0067.png` and `0095.png`. Other existing projects have a JPEG in slot 01 and blank PNGs in slots 02–04. Male Character 01 uses `render-01.jpg` through `render-05.jpg`; Male Character 02 still has four blank PNG slots. Female Character 01's media remains archived in its folder, with no active gallery. Female Character 02 has been removed.

A folder containing a project film also has `film.mp4`, which can be replaced by another real MP4 of that filename. Character galleries have no fake film.

## Extra slots, captions and new projects

`data/projects.json` is the gallery manifest: it lists each project's image order, captions, title, category and optional video. Files added to a folder are **not** automatically discovered. To add a fifth render or a brand-new project, add its entry to the manifest (or use the owner CMS after connecting it).

Do not put different characters in one project folder. `male-01` and `male-02` have separate active galleries; `female-01` is archived.

The free GitHub replacement workflow above is available now and does not need login CMS setup. If you later connect and publish through Supabase, its saved project document takes priority over this fallback manifest; the referenced repository images still update when replaced at the same paths. Newly created local manifest projects will need to be added to the connected CMS too.


## Homepage video gallery

The homepage video section reads data/video-gallery.json. Each video upload gets its own card and player. The Mocha Wood film is also attached to its image gallery through the `video` field in `data/projects.json` and follows the images on that project's gallery page.
