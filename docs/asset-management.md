# Portfolio asset management

Updated 2026-12-10. Use this living guide for routine media work. Historical migration inventories and ledgers remain useful for provenance but are not current asset counts.

## Storage and naming

- Projects: site/public/media/<companyFolder>/<project-slug>/
- Collections: site/public/media/<companyFolder>/ (use existing project folders for shared assets)
- Experiments: site/public/media/lab/<experiment-slug>/
- About: site/public/media/about/

Browser paths start with /media/. Use descriptive lowercase hyphenated filenames; keep stable existing paths unless a move is necessary. Prefer names that describe company, work, channel and sequence. Reuse one file when the same artwork is intentionally referenced from more than one page; don't copy duplicates just for folder symmetry.

## Import and provenance

1. Identify source Figma file/frame or original file, authorship, usage permission, and whether the work is exploration, proposed or shipped. Exclude references, competitor examples, confidential material and work Ayo cannot claim. A draft or disclaimer does not grant permission.
2. Compare against existing media and project references using file hashes and visual inspection where possible. Re-encoding and crops can hide duplicates from hashes.
3. Export individual source frames at suitable resolution, not giant Figma boards that make artwork unreadable. Keep a separate authorized original backup outside the public repo if it contains confidential or unused source material.
4. Optimize a copy, preserve actual aspect ratio, inspect the result and record source and transformation in the existing migration ledger or a project-specific inventory when meaningful. Include source node, destination path, ownership/status, dimensions, and reason for inclusion or exclusion. Do not record private source details publicly.
5. Update JSON references in projects, collections, experiments, covers, related components, reel and sharing images as applicable. Keep existing asset URLs if possible. Check that all references resolve before removing a superseded file.

## Formats and presentation

Use WebP for suitable stills; retain PNG or SVG where their transparency, fidelity or vector detail is needed. Use optimized MP4 with a representative local poster for motion when suitable. Do not flatten animated work into a still unless the still is explicitly a poster or static alternative. Preserve natural ratios for full artwork, especially tall emails and web captures. Use real dimensions and meaningful alt text, captions for context and status, and deliberate crop focus on covers. Don't enlarge low-resolution originals and claim improved detail.

Justified galleries remain the default; use editorial comparisons, guide viewers and other components only when they add meaning. Continuous scrolling and expanded presentation views must expose essential work without excessive clicks. Check at phone and desktop sizes, including focus, captions and readability.

## Safe replacement and cleanup

Search every content and source reference before moving or deleting media. Distinguish exact duplicate, intentional repeat, different crop and distinct iteration. Preserve original source files separately; no irreversible deletion without approval. Keep all portfolio artwork independent of Adobe Portfolio and work.akintilo.com. Links to actual external experiments are allowed, but cover images and supporting creative remain local.

Run npm run audit:media, npm run build and npm run test:sites from site. Inspect rendered media and check network requests/console where browser access is available. A successful build does not prove visual quality. Record the verification scope and any unresolved failures in the PR.
