![PPT Image Hybrid Rebuild](cover.png)

[简体中文](../README.md) · [Object counts](../examples/object-structure.json) · [Agent instructions (ZH)](../SKILL.md)

# Rebuild a slide for its next edit

Use a reference image to rebuild a slide as an editable PPTX. Your agent recreates labels, numbers and process steps as native objects while keeping detailed illustrations intact. Try renaming a step and moving it to see how well the slide holds up.

![A reconstructed process slide with figures on both sides](../examples/images/用户端_还原预览.png)

The reconstructed slide contained **71 shapes with text and 27 picture objects**. The [original count](../examples/object-structure.json) describes the file structure. The source deck is private, so the example includes a preview and an editing checklist.

## Try one slide

For Codex, run this in your project with [Skills CLI](https://github.com/vercel-labs/skills) (Node.js 22.20+). Other agents can read [SKILL.md](../SKILL.md) from a full checkout.

```sh
npx skills add yewanstar/ppt-image-hybrid-rebuild -a codex
```

Attach a reference image and any required template to an agent that can view images and write PPTX files.

> Use $ppt-image-hybrid-rebuild to recreate this slide. Make titles, numbers, process steps and arrows individually editable. Preserve the illustrations. Save a new file. On a copy, change one label and move a node, then report which edits and layout checks you actually verified.

## What to inspect

- Replace a title with a longer one. Look for clipping and old lettering left in the background.
- Move a node. Check the arrow endpoints and the neighboring labels.
- If the chart data must change, specify that before reconstruction and test a data point.

The [editing guide](../references/editable-boundary.md), [QA checklist](../references/qa-checklist.md), [worked example](../examples/README.md) and [environment notes](../PORTABILITY.md) are in Chinese. The workflow uses WPS on a copy for native layout checks. If WPS is unavailable, report that step as unverified. For raw product notes, start with [Client PPT Workflow](https://github.com/yewanstar/client-ppt-workflow).

---

**Yewanstar**　[Travel](https://github.com/yewanstar/travel-site-kit) · [Presentations](https://github.com/yewanstar/client-ppt-workflow) · **Slide reconstruction** · [Bids](https://github.com/yewanstar/bid-writing) · [Document search](https://github.com/yewanstar/read-local-documents) · [Reading journal](https://github.com/yewanstar/reading-journal-workflow)
