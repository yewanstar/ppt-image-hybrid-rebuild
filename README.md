![PPT 还原 · PPT Image Hybrid Rebuild](docs/cover.png)

[English](docs/english.md) · [案例](examples/README.md) · [编辑范围](references/editable-boundary.md) · [上手](#开始使用) · [SKILL.md](SKILL.md)

# 把截图变成可编辑 PPT

给助手一张参考图，告诉它下次还要改哪些地方。它会把标题、数字、流程节点和箭头重建成可编辑的 PPT 对象，保留复杂插画，另存为 PPTX。

拿到文件后，试着**改个标题**，看看底下会不会露出旧字。再**挪个节点**，看看箭头还指不指得准。

![业务流程页还原预览，文字、流程模块和两侧人物插画共存](examples/images/用户端_还原预览.png)

[放大看原图](examples/images/用户端_还原预览.png) · [查看对象统计](examples/object-structure.json)

这页历史还原稿里有 **71 个含文字的形状、27 个图片对象**。标题和步骤名称可以修改，两侧人物插画保留为图片。公开版附[拆解思路](examples/README.md)和原稿静态统计，不含原项目 PPT。

## 哪些地方可以改

| 下次要做的修改 | 这次怎么做 | 怎么验 |
| --- | --- | --- |
| 改标题、金额或编号 | 清掉底图上的原字，重建文本框 | 换一个更长的词，看有无重影和截断 |
| 调整流程顺序 | 把节点、容器和关键箭头分开重建 | 在副本上移动一个节点，检查箭头端点 |
| 替换人物插画 | 保留完整轮廓和阴影，单独放置 | 移开图片，看边缘有无残字和白块 |
| 更新图表数据 | 明确要求数据可编辑，重建图表 | 改一个数据点，核对标签和图形 |

## 开始使用

在 Codex 项目目录里运行下面的 [Skills CLI](https://github.com/vercel-labs/skills) 命令（Node.js 22.20+）。其他助手可以直接读完整仓库里的 [SKILL.md](SKILL.md)，再按示例描述任务。制作时需要助手能看图、能写入 PPTX 文件。

```sh
npx skills add yewanstar/ppt-image-hybrid-rebuild -a codex
```

附上一张参考图。如果有需要保留的模板，请一并提供。

```text
请使用 $ppt-image-hybrid-rebuild
把这张图还原为一页可编辑 PPT。
标题、数字、节点和箭头需要分别可改。
保留复杂插画，不铺整页截图。
请另存新稿，在副本上改标题、移节点。
交付时说明实际能改的范围，以及做过哪些检查。
```

## 拿到文件后

先在副本中改字、移节点，再对照参考图检查断行、箭头方向和图片接缝。需要精确匹配字体时，请提供原字体。本流程用 WPS 打开副本做原生版式验收。缺少 WPS 时，交付说明会标明这一步尚未完成。

[案例拆解](examples/README.md) · [构建方法](references/rebuild-workflow.md) · [验收清单](references/qa-checklist.md) · [环境说明](PORTABILITY.md)

手里只有产品材料，尚未确定每页讲什么？从[客户汇报工作流](https://github.com/yewanstar/client-ppt-workflow)开始。

---

**Yewanstar**　[旅行网站](https://github.com/yewanstar/travel-site-kit) · [客户汇报](https://github.com/yewanstar/client-ppt-workflow) · **PPT 还原** · [标书编制](https://github.com/yewanstar/bid-writing) · [文档检索](https://github.com/yewanstar/read-local-documents) · [阅读室](https://github.com/yewanstar/reading-journal-workflow)
