# motion-graphics-core

**排行榜图形布局** · 把同一指标的观测值转换为可绘制的名次、行位置与归一化条长。

首版提供一个可执行的 JavaScript 接口。适用于数据图表编辑器及动态信息图渲染器。仅使用标准库，无需网络服务、模型、素材或账号。

## 本地验证

需要 Node.js 22+ 和 npm。进入仓库根目录，依次执行以下命令。

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run check
npm run demo
npm run verify:package
```

示例为合成数据。A、B 并列第一，C 排第三，三条的长度比例是 1、1、0.5。

## 从其他项目调用

在仓库中执行 `npm pack --offline --ignore-scripts`。在调用方项目运行 `npm install --offline --ignore-scripts --no-audit --no-fund /path/to/motion-graphics-core-0.1.0-alpha.1.tgz`，将路径替换为生成的压缩包。以下示例可保存为 `demo.mjs` 后执行 `node demo.mjs`。

```js
import { layoutRanking } from 'motion-graphics-core';

const result = layoutRanking([
  { id: 'C', value: 4 }, { id: 'A', value: 8 }, { id: 'B', value: 8 }
]);
console.log(JSON.stringify(result, null, 2));
```

同一指标、单位和时间点的数组。每行有唯一非空字符串 id（首尾无空白）及非负有限数值 value。order 可取 desc（越大越好）或 asc（越小越好）。

返回 ranking/v1，含 order、max 与 bars。每行输出 id、value、从 1 开始的 rank、从 0 开始的 row 和 ratio。数值精确相等时并列且保留输入顺序，名次采用 1、1、3。全零条长为 0，空输入 max 为 0。

## 范围与维护

此版本未实现采集、事实核验、跨榜加权、品牌样式、动画插值或视频合成。示例仅用合成数据。软件包仅供本地安装，未选择开源许可，也未发布到 npm。清单中的 `private` 用于防止误发至包注册表，Git 仓库的公开可见性单独管理。

[需求](docs/requirements.md) · [架构](docs/architecture.md) · [实施与验收](docs/implementation.md) · [建仓决定](docs/formation.md)
