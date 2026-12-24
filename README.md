[![玄武湖原稿，选中需要修改的出发时间](docs/plates/cover.jpg)](https://yewanstar.github.io/ppt-image-hybrid-rebuild/)

[在线改这页 PPT](https://yewanstar.github.io/ppt-image-hybrid-rebuild/)　·　[下载改好的通知](https://raw.githubusercontent.com/yewanstar/ppt-image-hybrid-rebuild/main/examples/return-notice.pptx)　·　[看原图](examples/reference.jpg)　·　[用自己的截图](#用自己的参考图试一次)　·　[English](docs/english.md)

# 从一张截图到可编辑的 PPT

**PPT Image Hybrid Rebuild** 帮你把截图还原成一页可继续修改的 PPT。时间和站名可以分别选中，右半幅湖景可以整张替换。

“晚五分钟出发，打车过去，还是六点零五分见。”

在[南京样稿](https://yewanstar.github.io/ppt-image-hybrid-rebuild/)里切换「原图」和「改稿」。出发从 **17:15** 变成 **17:20**，页眉换成「打车返程」，右下角写着「新街口站 20 口见」。约好的 **18:05** 留在原位。

把会合地点换成「酒店大堂见」，下载 PPTX。打开文件再改一次橙色的时间，看看哪个文本框跟着变。

[![在线改稿，17:20 从解放门打车返程，18:05 在新街口站 20 口见](docs/plates/live.jpg)](https://yewanstar.github.io/ppt-image-hybrid-rebuild/)

## 用自己的参考图试一次

在 Codex 项目里用 [Skills CLI](https://github.com/vercel-labs/skills) 安装（Node.js 22.20+）。也可以让能看图、写入 PPTX 的助手直接读仓库里的 [SKILL.md](SKILL.md)。

```sh
npx skills add yewanstar/ppt-image-hybrid-rebuild -a codex
```

附上题图和手边的素材，把下一次要改的地方说清楚。

> 用 $ppt-image-hybrid-rebuild 把这张图还原为一页 16∶9 的 PPT。时间和站名分别做成文本框，湖景用一张独立图片，分隔线用原生形状。在选择窗格里按用途命名。保留原版，另存一页发给同伴的通知。改成 17:20 打车返程，18:05 在新街口站 20 口见。用 WPS 打开改稿，检查时间、站名和图文接缝。

拿到文件后，在仓库根目录用 Python 3 查一下新时间和会合地点各在哪个文本框里。把文件路径换成你的改稿，就能检查自己的页面。

```sh
python3 scripts/check_text.py examples/return-notice.pptx --page 1 "17:20" "18:05" "新街口站 20 口见"
```

[查看示例文件和本地运行方法](studio/README.md)

## 再试一次，这回两个时间都要改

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

## 换成一张业务流程图

![业务流程页局部。选中第二步的进度查询，观察两侧箭头](docs/plates/process.jpg)

流程图多了一种改法。把「进度查询」改成「申请进度查询」，看看字框够不够宽。再微调第二步整组的位置，检查编号有没有跟着走，两边的箭头还对不对得齐。

[看完整业务页和拆解步骤](examples/README.md#给流程图换个标题) · [对象如何分组](references/editable-boundary.md) · [还原方法](references/rebuild-workflow.md) · [验收清单](references/qa-checklist.md)

本例的时间取自[南京两日路书](https://github.com/yewanstar/travel-site-kit)。[练习素材说明](examples/ASSETS.md) · [运行环境](PORTABILITY.md) · [从产品材料开始做汇报](https://github.com/yewanstar/client-ppt-workflow)

---

**Yewanstar**　[旅行网站](https://github.com/yewanstar/travel-site-kit) · [客户汇报](https://github.com/yewanstar/client-ppt-workflow) · **PPT 还原** · [标书编制](https://github.com/yewanstar/bid-writing) · [文档检索](https://github.com/yewanstar/read-local-documents) · [阅读室](https://github.com/yewanstar/reading-journal-workflow)
