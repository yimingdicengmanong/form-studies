# Form Studies

[作品总览 / View live](https://yimingdicengmanong.github.io/form-studies/)

三组独立的产品页面，围绕「如何用交互说明产品」设计。站点共享购物袋与测试脚本，分别提供独立入口。品牌、规格与售价为概念展示，购物袋仅在浏览器本地保存，无支付、订单或用户追踪。

| 作品 | 技术与交互 | 源码 |
| --- | --- | --- |
| [Sola Eyewear](https://yimingdicengmanong.github.io/form-studies/sola/) | 超椭圆镜框、曲线镜腿、镜片拆解、材质切换 | [页面](sola/page.html) · [模型](studio.ts) |
| [Orbit Audio](https://yimingdicengmanong.github.io/form-studies/orbit/) | GLSL 绘制交错微孔、动态光照、滚动运镜、配色切换 | [页面](orbit/page.html) · [着色器](studio.ts) |
| [Linden House](https://yimingdicengmanong.github.io/form-studies/linden/) | 实景轮播、视差滚动、分类筛选、商品弹窗 | [页面](linden/page.html) · [目录](linden/main.ts) |

## 运行

Node.js 20+，npm。依赖版本由 lockfile 固定。

```sh
npm ci
npm run dev
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

在另一个终端运行 `npm test`。测试脚本使用本机 Chrome 和 Playwright Core，检查 1440 × 900 与 390 × 844 两种视口下的页面、购物袋、控制台错误及横向溢出，并保存首屏和滚动截图。可通过 CHROME_PATH 指定 Chrome 可执行文件。

## 设计与实现

- Vue 3 + TypeScript + Vite 多页面构建。编辑各目录的 page.html，启动或构建时通过 pack.cjs 合入 bag.html，生成 index.html。商品与购物袋状态在 shop.ts。
- Three.js 根据参数生成模型，无需外部 GLB。使用环境贴图与方向光表现材质。手机端限制像素比，离开视口时跳过绘制。无 WebGL 时使用同一模型的静态渲染。
- GSAP ScrollTrigger 驱动 3D 旋转和文案，Lenis 管理滚动。支持拖动、键盘方向键、减少动态效果偏好。
- Linden 的摄影素材来自 Unsplash，已保存在 public/home。按文件编号列出来源：[0](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0) · [1](https://images.unsplash.com/photo-1567538096630-e0c55bd6374c) · [2](https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e) · [3](https://images.unsplash.com/photo-1507473885765-e6ed057f782c) · [4](https://images.unsplash.com/photo-1567016432779-094069958ea5) · [5](https://images.unsplash.com/photo-1586023492125-27b2c045efd7) · [6](https://images.unsplash.com/photo-1616486338812-3dadae4b4ace)。
- GitHub Pages 通过 gh-pages 分支托管 dist 的静态产物。使用相对资源路径，支持子目录部署。

