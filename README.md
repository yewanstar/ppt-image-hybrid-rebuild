![PPT 还原 · PPT Image Hybrid Rebuild](docs/cover.png)

[English](docs/english.md) · [案例](examples/README.md) · [编辑范围](references/editable-boundary.md) · [上手](#开始使用) · [SKILL.md](SKILL.md)

# 把截图变成可编辑 PPT

改一个数字，底下却露出旧字。挪走一个节点，箭头还停在原地。这个 Skill 从你**下一次要怎么改**出发，决定哪些部分重建为原生对象，哪些插画可以完整保留。

![业务流程页还原预览，文字、流程模块和两侧人物插画共存](examples/images/用户端_还原预览.png)

[**1 页 · 71 个含文字的形状 · 27 个图片对象**](examples/object-structure.json)

上图是既有还原稿的预览。人物和复杂插画按素材保留，标题、业务文字和流程结构按编辑需要重建。统计来自历史文件的静态检查，公开仓库提供预览和方法，原项目 PPT 不随附。

## 哪些地方可以改

| 下次要做的修改 | 这次怎么做 | 怎么验 |
| --- | --- | --- |
| 改标题、金额或编号 | 清掉底图上的原字，重建文本框 | 换一个更长的词，看有无重影和截断 |
| 调整流程顺序 | 把节点、容器和关键箭头分开重建 | 在副本上移动一个节点，检查箭头端点 |
| 替换人物插画 | 保留完整轮廓和阴影，单独放置 | 移开图片，看边缘有无残字和白块 |
| 更新图表数据 | 明确要求数据可编辑，重建图表 | 改一个数据点，核对标签和图形 |

## 开始使用

用 [Skills CLI](https://github.com/vercel-labs/skills)（Node.js 22.20+）安装，或将完整目录交给能看图、能生成 PPTX 的助手读取。

```sh
npx skills add yewanstar/ppt-image-hybrid-rebuild -a codex
```

附上一张参考图。如果有需要保留的模板，请一并提供。

```text
请使用 $ppt-image-hybrid-rebuild
把这张图还原为一页可编辑 PPT。
标题、数字、节点和箭头需要分别可改。
保留两侧人物插画，不铺整页截图。
请另存新稿，在副本上改标题、移节点。
交付时说明实际能改的范围，以及做过哪些检查。
```

## 拿到文件后

先在副本中改字、移节点，再对照参考图检查断行、箭头方向和图片接缝。需要精确匹配字体时，请提供原字体。本流程用 WPS 打开副本做原生版式验收。缺少 WPS 时，交付说明会标明这一步尚未完成。

[案例拆解](examples/README.md) · [构建方法](references/rebuild-workflow.md) · [验收清单](references/qa-checklist.md) · [环境说明](PORTABILITY.md)

手里只有产品材料，尚未确定每页讲什么？从[客户汇报工作流](https://github.com/yewanstar/client-ppt-workflow)开始。

---

**Yewanstar**　[旅行网站](https://github.com/yewanstar/travel-site-kit) · [客户汇报](https://github.com/yewanstar/client-ppt-workflow) · **PPT 还原** · [标书编制](https://github.com/yewanstar/bid-writing) · [文档检索](https://github.com/yewanstar/read-local-documents) · [阅读室](https://github.com/yewanstar/reading-journal-workflow)
