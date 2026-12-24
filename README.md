# Form Studies

[作品总览 / View live](https://yimingdicengmanong.github.io/form-studies/)

四组独立的产品页面，围绕「如何用交互说明产品」设计。站点共享购物袋与测试脚本，分别提供独立入口。品牌、规格与售价为概念展示，购物袋仅在浏览器本地保存，无支付、订单或用户追踪。

| 作品 | 技术与交互 | 源码 |
| --- | --- | --- |
| [Sola Eyewear](https://yimingdicengmanong.github.io/form-studies/sola/) | 超椭圆镜框、曲线镜腿、镜片拆解、材质切换 | [页面](sola/page.html) · [模型](studio.ts) |
| [Orbit Audio](https://yimingdicengmanong.github.io/form-studies/orbit/) | GLSL 绘制交错微孔、动态光照、滚动运镜、配色切换 | [页面](orbit/page.html) · [着色器](studio.ts) |
| [Linden House](https://yimingdicengmanong.github.io/form-studies/linden/) | 实景轮播、视差滚动、分类筛选、商品弹窗 | [页面](linden/page.html) · [目录](linden/main.ts) |

## [Poma Soda · Shopify 主题](https://yimingdicengmanong.github.io/form-studies/poma/)

[Liquid 源码](theme/) · [主题 ZIP](https://yimingdicengmanong.github.io/form-studies/poma/poma-theme.zip)

静态预览使用 LiquidJS 和演示商品数据生成，购物袋使用 localStorage。实际 Shopify 主题使用店铺商品、原生商品表单和购物车。未连接正式店铺测试。上传 ZIP 后在模板编辑器的 Soda showcase 选择已发布的饮料商品系列（最多展示 6 款），为商品配置图片、价格和包装变体。上线前在测试店验证购物车、结账与配送。该主题面向单系列展示，不含完整商用店铺的所有模板。

## 加载策略
首页和商品图片采用多尺寸 WebP、首屏预加载及非首屏懒加载。WebGL 初始化期间先显示同款产品静态图。使用 node smoke.cjs 测试由 vite build --outDir release 生成的文件。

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

