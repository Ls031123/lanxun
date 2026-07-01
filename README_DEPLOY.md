# hubeilanxun.com 正式部署说明

## 1. 选择托管方式

### 推荐方式 A：Netlify（最简单）
1. 注册 Netlify 账号。
2. 新建站点，选择从 GitHub 仓库部署。
3. 连接你的仓库，并设置部署目录为 `.`。
4. 部署完成后，在 Netlify 控制台中设置自定义域名 `hubeilanxun.com`。
5. 在域名 DNS 管理处添加以下记录：
   - `A` 记录：指向 Netlify 提供的 IP 地址
   - `CNAME` 记录：`www` 指向你的 Netlify 域名，例如 `your-site.netlify.app`

### 推荐方式 B：GitHub Pages
1. 将项目推送到 GitHub 仓库。
2. 在仓库设置中启用 GitHub Pages，选择 `main` 分支的根目录。
3. 在 GitHub Pages 设置中添加自定义域名 `hubeilanxun.com`。
4. 在域名 DNS 管理处添加记录：
   - `A` 记录：`185.199.108.153`
   - `A` 记录：`185.199.109.153`
   - `A` 记录：`185.199.110.153`
   - `A` 记录：`185.199.111.153`
   - 可选 `CNAME` 记录：`www` 指向 `hubeilanxun.com`

## 2. 准备域名

你需要先购买并管理 `hubeilanxun.com` 的域名。如果已经购买，请登录你的域名注册商后台，添加 DNS 记录。

## 3. 已创建的辅助文件

- `CNAME`：用于 GitHub Pages 自定义域名。
- `netlify.toml`：用于 Netlify 部署配置。
- `.github/workflows/gh-pages.yml`：用于 GitHub Pages 自动部署。
- `README_DEPLOY.md`：当前部署说明文档。

## 4. 本地托管测试

使用本地命令启动站点：

```bash
npm start
```

然后访问电脑的局域网 IP：

```text
http://<你的电脑IP>:3000
```

## 5. 说明

当前项目已经是静态页面，可直接托管在静态站点服务上。正式域名访问需要完成 DNS 配置并在托管服务中绑定域名。