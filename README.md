# tech-profile

Ricky C. 的个人作品主页（全栈程序员定位），由 `resume/resume_fullstack.html` 的内容整理而来的 Vue 3 + Vite 版本。

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build     # 产物在 dist/，base 为 './'，可放在任意子目录
npm run preview   # 本地预览构建产物
```

## 部署到 GitHub Pages

本项目是独立仓库，发布由 `.github/workflows/deploy.yml` 完成：推送到 `main`（或 `master`）后自动 `npm ci`、`npm run build`，把 `dist/` 发布到 Pages。

### 首次发布

1. 在 GitHub 新建空仓库（如 `tech-profile`，Public；不要勾选 README / .gitignore）。
2. 在本目录初始化并推送：

   ```bash
   git init -b main
   git add .
   git commit -m "init: tech-profile"
   git remote add origin git@github.com:<用户名>/tech-profile.git
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages → Build and deployment**，Source 选 **GitHub Actions**。
4. 等 Actions 运行完，访问 `https://<用户名>.github.io/tech-profile/`。

### 以后更新

```bash
git add . && git commit -m "update" && git push
```

Actions 会自动重新构建发布。

### 说明

- `vite.config.js` 的 `base: './'` 让产物使用相对路径，所以仓库名随便取，不用改配置。
- `node_modules/`、`dist/` 已写入 `.gitignore`，不会被提交。
- 如需自定义域名，在 `public/` 下放 `CNAME` 文件（内容为域名），再到 Pages 设置里配置。

## 结构

- `src/i18n/`：vue-i18n 初始化与 `locales/zh-CN.js`、`locales/en.js` 两套完整文案
- `src/data/site.js`：与语言无关的内容（邮箱、友链）
- `src/components/`：按页面区块拆分的组件（每个区块一个 SFC，样式 scoped）
- `src/directives/reveal.js`：`v-reveal` 滚动进入视口淡入
- `src/composables/`：取当前语言内容（`useSite`）、语言切换（`useLocale`）、复制邮箱、友情链接显隐
- `src/styles/base.css`：设计 token、全局重置与共享样式

## 多语言

- 默认 `zh-CN`，顶部导航的 `EN / 中文` 按钮可切换，选择会存进 `localStorage`（`tech-profile-locale`）
- 切换时同步 `<html lang>`、页面标题与 meta 描述
- 新增文案请同时补 `src/i18n/locales/zh-CN.js` 和 `en.js`；数组 / 带 HTML 的内容由 `useSite()` 通过 `tm()` 读取

## 友链开关

浏览器控制台执行：

- `hideLinks()` 隐藏
- `links()` 显示
- `toggleLinks()` 切换
