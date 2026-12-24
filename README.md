![玄武湖返程手记。选中出发时刻，右侧湖景插画保持完整](docs/plates/cover.jpg)

[English](docs/english.md) · [下载练习稿](https://raw.githubusercontent.com/yewanstar/ppt-image-hybrid-rebuild/main/examples/nanjing.pptx) · [题图](examples/reference.jpg) · [插画](examples/nanjing-print.png)

# 从截图到可编辑 PPT

“明天提前十分钟走，帮我改下这页。”

我想点中 **17:15** 就能改字，让松针、落日和帆船都留在原位。做 **PPT Image Hybrid Rebuild** 这套 Skill 时，我按下一次改稿的需要拆图。文字和线条用 PPT 原生对象，湖景保留整幅插画。

## 先试着改两个时间

打开[两页练习稿](https://raw.githubusercontent.com/yewanstar/ppt-image-hybrid-rebuild/main/examples/nanjing.pptx)，复制第一页。选中橙色的「出发时刻」，把 **17:15** 改成 **17:05**。返程仍留 50 分钟，左下角的「到达时刻」该改成几点？

<details>
<summary>展开答案，放大看两页的变化</summary>

答案是 **17:55**，也可以翻到原稿第二页核对。两个时间各有一个文本框。把橙色数字拖到旁边，原来的位置会露出干净的纸色。

![WPS 导出的两页局部对照。出发从 17:15 改到 17:05，到达从 18:05 改到 17:55](docs/plates/ten-minutes.jpg)

</details>

## 我把这页拆成了什么？

![对象分解示意。8 个文本框、2 条分隔线和 1 张完整的湖景插画](docs/plates/layers.jpg)

在选择窗格里找「出发时刻」「到达时刻」和「湖景插画」，可以逐个隐藏、移动或替换。

- **文字按修改动作拆。** 时间和站名分开，换上更长的站名时，可以单独调宽站名框。
- **两条线定住版面。** 标题上方和到达时间上方各放一个细矩形。换字以后，页眉和页脚仍沿着原来的边线排齐。
- **插画保留整幅。** 松枝压着落日，倒影连着水面。这些细节一起移动，换图时也只选一次。

## 只有一张题图，怎么开始？

![1920 × 1080 题图的拆分位置。左边 840 像素排字，右边 1080 像素保留方形插画](docs/plates/outline.jpg)

打开[原尺寸题图](examples/reference.jpg)，从右边量出一个 **1080 × 1080** 的正方形。左边剩下 840 像素，正好放文字。在 16∶9 幻灯片上，把分界线放在页宽的 **43.75%** 处，右侧插画贴齐上下边缘。

手边有[独立插画](examples/nanjing-print.png)就直接放进去。只有题图时，从右侧取这块正方形。左边用纯色背景重新排字，标题、出发时刻和到达时刻共用左侧的视觉对齐线。

## 用自己的参考图试一次

在 Codex 项目里用 [Skills CLI](https://github.com/vercel-labs/skills) 安装（Node.js 22.20+）。也可以让能看图、写入 PPTX 的助手直接读仓库里的 [SKILL.md](SKILL.md)。

```sh
npx skills add yewanstar/ppt-image-hybrid-rebuild -a codex
```

附上题图和手边的素材，把下一次要改的地方说清楚。

> 用 $ppt-image-hybrid-rebuild 把这张图还原为一页 16∶9 的 PPT。时间和站名分别做成文本框，湖景用一张独立图片，分隔线用原生形状。在选择窗格里按用途命名。另存一份练习稿，再复制一页，把出发和到达时间各提前十分钟。用 WPS 查看两页，核对数字、断行和图文接缝。

## 换成一张业务流程图

![业务流程页局部。选中第二步的进度查询，观察两侧箭头](docs/plates/process.jpg)

流程图多了一种改法。把「进度查询」改成「申请进度查询」，看看字框够不够宽。再微调第二步整组的位置，检查编号有没有跟着走，两边的箭头还对不对得齐。

[看完整业务页和拆解步骤](examples/README.md#给流程图换个标题) · [对象如何分组](references/editable-boundary.md) · [还原方法](references/rebuild-workflow.md) · [验收清单](references/qa-checklist.md)

本例的时间取自[南京两日路书](https://github.com/yewanstar/travel-site-kit)。[练习素材说明](examples/ASSETS.md) · [运行环境](PORTABILITY.md) · [从产品材料开始做汇报](https://github.com/yewanstar/client-ppt-workflow)

---

**Yewanstar**　[旅行网站](https://github.com/yewanstar/travel-site-kit) · [客户汇报](https://github.com/yewanstar/client-ppt-workflow) · **PPT 还原** · [标书编制](https://github.com/yewanstar/bid-writing) · [文档检索](https://github.com/yewanstar/read-local-documents) · [阅读室](https://github.com/yewanstar/reading-journal-workflow)
