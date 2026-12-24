[![Select the departure time on the original slide](plates/cover.jpg)](https://yewanstar.github.io/ppt-image-hybrid-rebuild/)

[简体中文](../README.md) · [Download the practice deck](https://raw.githubusercontent.com/yewanstar/ppt-image-hybrid-rebuild/main/examples/nanjing.pptx) · [Reference image](../examples/reference.jpg) · [Lake illustration](../examples/nanjing-print.png) · [SKILL.md](../SKILL.md)

# Rebuild a slide for its next edit

[Edit the Nanjing slide](https://yewanstar.github.io/ppt-image-hybrid-rebuild/) · [Download the finished slide](https://raw.githubusercontent.com/yewanstar/ppt-image-hybrid-rebuild/main/examples/return-notice.pptx)

The group wants to leave five minutes later and take a taxi. Change **17:15** to **17:20**, keep the **18:05** meeting time and update the meeting point. Switch between 原图 and 改稿 to see what changed. The editor uses the reconstructed Nanjing slide. Download the PPTX, then edit the orange time in your presentation software.

[![A revised taxi departure and the fixed meeting time](plates/live.jpg)](https://yewanstar.github.io/ppt-image-hybrid-rebuild/)

The exercise below changes both times.

## Try the edit

Duplicate the first slide in the [practice deck](https://raw.githubusercontent.com/yewanstar/ppt-image-hybrid-rebuild/main/examples/nanjing.pptx). Change the orange departure time to **17:05**. Keep the same 50-minute window for the return trip. What goes in the bottom left corner?

<details>
<summary>Check your answer against the second slide</summary>

![Departure changes from 17:15 to 17:05. Arrival changes from 18:05 to 17:55.](plates/ten-minutes.jpg)

The arrival time is **17:55**. Move the orange time aside to see the plain paper color underneath.

</details>

## Choose what moves together

![Exploded view of eight text boxes, two rules and one illustration](plates/layers.jpg)

Open the Selection Pane. Look for 出发时刻 (departure), 到达时刻 (arrival) and 湖景插画 (lake illustration).

- **Eight text boxes** keep the times independent of the station names.
- **Two thin rectangles** mark the header and footer. Drag a side handle to adjust their width.
- **One picture** holds the entire landscape. Replace it in a single operation.

## Start with a flat image

![A 1920 by 1080 reference with an 840-pixel text column and a square illustration](plates/outline.jpg)

On the [1920 × 1080 reference](../examples/reference.jpg), measure a 1080-pixel square from the right. That leaves 840 pixels for type. Set a guide at **43.75%** of the slide width, place the [original illustration](../examples/nanjing-print.png) on the right and rebuild the type on a solid background. If you have just the reference, the square gives you the crop.

## Rebuild your own slide

Install with [Skills CLI](https://github.com/vercel-labs/skills) in a Codex project (Node.js 22.20+). Other agents with image input and PPTX authoring tools can read [SKILL.md](../SKILL.md) from a local checkout.

```sh
npx skills add yewanstar/ppt-image-hybrid-rebuild -a codex
```

> Use $ppt-image-hybrid-rebuild to rebuild this image as a 16:9 slide. Give each time and station name a separate text box. Keep the illustration intact. Use native shapes for the rules. Name the objects by function. Save a new deck, duplicate the slide and move both times ten minutes earlier. Check the layout in WPS.

## Now try a process diagram

![The second step of a process diagram, with the title selected](plates/process.jpg)

On a diagram of your own, expand **进度查询** (Progress) to **申请进度查询** (Application progress). Then nudge the whole step. Check the fit of the longer title, the position of the step number and the ends of both arrows.

[Full process example](../examples/README.md#给流程图换个标题) · [Object counts](../examples/object-structure.json) · [Editing guide](../references/editable-boundary.md) · [Setup](../PORTABILITY.md) · [Image credits](../examples/ASSETS.md) · [The original Nanjing itinerary](https://github.com/yewanstar/travel-site-kit/blob/main/docs/english.md)

---

**Yewanstar**　[Travel](https://github.com/yewanstar/travel-site-kit) · [Presentations](https://github.com/yewanstar/client-ppt-workflow) · **Slide reconstruction** · [Bids](https://github.com/yewanstar/bid-writing) · [Document search](https://github.com/yewanstar/read-local-documents) · [Reading journal](https://github.com/yewanstar/reading-journal-workflow)
