# 鲸鲸 · DSH 壁纸引擎扩展

[English](README.en.md) | 中文

v0.2.4。为 DSH 壁纸引擎增加清爽背景、沉浸互动、透明竖排菜单及设置界面避让。

**请先下载原壁纸，并安装 DSH 壁纸引擎插件，再安装本扩展。**

## 安装顺序

### 1. 下载并构建原壁纸

从 [deepseek-companion-wallpaper](https://github.com/fjdsjd/deepseek-companion-wallpaper) 下载源码（测试版本 1.4.4），按原项目说明执行：

```powershell
npm ci
npm run build
```

请保留完整 `dist` 目录，不能只拿 `index.html`。

### 2. 安装 DSH 壁纸引擎

```powershell
dsh plugin --profile desktop add dsh-plugin-wallpaper-engine
```

要求主插件 **1.5.4 或更新兼容版本**，且主插件与媒体桥组件已启用。无需在后台运行 Wallpaper Engine；本扩展服务于 DSH 窗口，不设置 Windows 桌面壁纸。

### 3. 准备并安装本扩展

在本仓库根目录运行（路径替换为你自己的）：

```powershell
npm run prepare:wallpaper -- "D:/dsh壁纸/deepseek-companion-wallpaper/dist"
npm run check
npm pack --pack-destination "C:/Users/你的用户名/dsh-plugins"
dsh plugin --profile desktop add "C:/Users/你的用户名/dsh-plugins/dsh-plugin-wallpaper-engine-jingjing-0.2.4.tgz"
```

`prepare:wallpaper` 将本机壁纸复制进安装包并接入扩展适配器。仓库本身不含原壁纸素材。打包后不要移动/删除 `file:` 安装引用的 tgz；建议长期保存在统一插件目录。若未热加载，保存工作后重启 DSH。

## 使用

1. 在壁纸库选择“鲸鲸 · 清爽背景（扩展包）”。
2. 普通模式只有右侧小鲸鱼入口，切换其他壁纸时自动隐藏。
3. 点击进入沉浸互动：竖排菜单常驻，可摸头、左右捏脸、喂饭、学习、抱抱，并切换显示/隐藏壁纸文字。
4. 打开设置时菜单隐藏，关闭后恢复。设置中 Esc 先关闭设置，再次 Esc 返回工作区。

沉浸模式只遮住 DSH 工作区，不关闭会话或终止任务。

## 依赖与限制

| 项目 | 要求 |
|---|---|
| Node.js | >=22.12.0 |
| DSH | 兼容主插件的 0.1 / 0.2 / 0.3 内核；本机测试为 0.2 系列 |
| DSH 壁纸引擎 | `dsh-plugin-wallpaper-engine >=1.5.4`，通过 peerDependencies 声明，不随本扩展打包 |
| 原壁纸 | 先自行下载并构建，测试版本 1.4.4 |

沉浸视图为独立实例，情绪不与背景同步；暂未桥接系统音乐；沉浸设置仅本次实例有效；配音受浏览器自动播放策略影响。菜单显示依赖主插件的层钩子与壁纸清单接口，未来版本接口变化可能需要适配。停止扩展会清理界面与资源服务，已复制的壁纸库工程保留。

## 许可

扩展代码 MIT；原壁纸图片、配音和字体遵循各自许可。详见 [THIRD_PARTY.md](THIRD_PARTY.md)。本仓库不提供捆绑原壁纸素材的公开下载包。
