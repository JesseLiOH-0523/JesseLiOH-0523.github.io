# FrSCN 的个人主页

原生 HTML、CSS 和 JavaScript，无需安装依赖。克隆或解压后，在浏览器打开根目录的 `index.html` 即可浏览。

| 路径 | 用途 |
| --- | --- |
| `index.html` | 个人介绍、公开栏目入口 |
| `dankagu/index.html` | DankaguPL Lab 和当前精选的 Scatter Analyzer |
| `lyrics/index.html` | 歌词索引页 |
| `lyrics/catalog.js` | 歌名、演唱版本、歌词与振假名 |
| `lyrics/song.html` | 全部歌曲共用的阅读页 |
| `about/index.html` | 个人介绍 |
| `travel/aeroplan.html`、`travel/spotting.html` | 航空栏目 |
| `assets/home.css`、`assets/sections.css` | 首页与各栏目样式 |

## 添加第一首歌

只需编辑 `lyrics/catalog.js` 中的 `lyricCatalog` 数组。一首歌写一条记录，每条记录使用一个唯一、稳定的 `id`。以下仅为字段占位说明。

```js
const lyricCatalog = [
  {
    id: "song-id",
    title: "曲名",
    versions: [
      {
        label: "日语原版",
        lang: "ja",
        singer: "演唱者",
        lines: [
          [{ text: "漢字", reading: "かんじ" }, "其余文字"],
          [],
          ["下一段的第一行"]
        ]
      },
      {
        label: "中文翻唱",
        lang: "zh-CN",
        singer: "翻唱者",
        lines: [["该翻唱版本的第一行"]]
      }
    ]
  }
];
```

- `versions` 保留每个演唱版本的独立歌词与行数。第一个版本默认显示。用不同的 `label` 区分同一语言的多个翻唱。`singer` 可省略。
- `lines` 中每个数组代表一行，空数组表示段落间隔。普通文字写字符串，需要振假名的词组写成 `{ text, reading }`。汉字与假名以演唱版本的实际发音为准。
- 保存后刷新歌词库。新曲目会出现在索引中，曲名链接指向 `lyrics/song.html?id=song-id`。读者可以一键切换演唱版本，并在有标音的版本中控制振假名显示。

## 维护栏目

- 在首页的 `.hero-copy` 中编辑英文简介，在 `about/index.html` 中扩写。首页头像为内嵌 WebP。
- Lab 目前展示 Scatter Analyzer。其他工具准备好后，在 `dankagu/index.html` 中加入入口。
- 添加新栏目时，在根目录建一个子目录，并在各页面的主导航和首页补上入口。

## 发布

GitHub 仓库应归个人账号 `JesseLiOH-0523` 所有，仓库名为 `JesseLiOH-0523.github.io`。将本目录内的文件放在 `main` 分支根目录。在 **Settings → Pages → Deploy from a branch** 选择 **main** 和 **/(root)**。成功部署后可通过 `https://jesselioh-0523.github.io/` 访问。

这里仅放可公开的内容。私人文件保存在独立的私人仓库。
