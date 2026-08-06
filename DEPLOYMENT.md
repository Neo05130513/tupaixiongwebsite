# 途派熊官网部署说明

## 1. 环境要求

- Node.js 22 或更高版本
- pnpm 11
- 支持 Next.js Node Runtime 的 Linux 服务器、容器平台或云平台

## 2. 安装与构建

    pnpm install
    pnpm verify
    pnpm start

默认生产端口为 3000，可通过 PORT 环境变量修改。

## 3. 必填上线配置

复制 .env.example 为 .env.production，并设置：

- NEXT_PUBLIC_SITE_URL：官网正式 HTTPS 地址；
- NEXT_PUBLIC_MERCHANT_LOGIN_URL：商家运营平台正式登录地址；
- LEAD_FILE_PATH：合作申请持久化文件的绝对路径，部署账号必须拥有目录读写权限；
- ADMIN_USERNAME：官网合作申请管理后台账号；
- ADMIN_PASSWORD：管理后台强密码；
- ADMIN_SESSION_SECRET：不少于32个字符的随机会话签名密钥；
- LEAD_WEBHOOK_URL：可选的新申请通知Webhook；
- LEAD_WEBHOOK_FORMAT：generic 或 wecom；
- LEAD_WEBHOOK_SECRET：通用Webhook需要鉴权时填写。

合作申请会先写入 `LEAD_FILE_PATH`，成功后再尝试发送Webhook通知。Webhook失败不会丢失后台记录；持久化写入失败时表单会明确返回失败。公开生产环境不得在未配置持久化目录时上线合作表单。

管理后台地址为 `https://正式域名/admin`。后台采用 HttpOnly、SameSite=Strict 会话 Cookie，登录有效期为8小时，并带有登录频率限制。上线后应立即更换示例账号和密码，不得将 `.env.production` 提交到代码仓库。

`LEAD_FILE_PATH` 必须位于持久化磁盘，不适合使用会在重启后清空本地文件的无状态 Serverless 临时目录。建议每天备份该文件，并限制为仅部署账号可读写。

## 4. 可选分析配置

- NEXT_PUBLIC_ANALYTICS_SRC：统计脚本地址；
- NEXT_PUBLIC_ANALYTICS_DOMAIN：官网域名。

未设置时不会加载任何第三方统计脚本。

## 5. 经营数据接口

当前全国运营地图、经营指标和动态事件已封装在 OperationsNetwork 组件中。正式接入途派熊及小嘿象运营平台时，应将本地事件数据替换为经过脱敏的接口数据，建议设置约五分钟延迟。

正式数据不得包含用户姓名、手机号、身份证、完整订单号、完整车牌号或精确个人位置。

## 6. 域名及反向代理

使用 Nginx 时建议：

- HTTP 强制跳转 HTTPS；
- 反向代理至 127.0.0.1:3000；
- 保留 X-Forwarded-For 与 X-Real-IP 请求头；
- 开启 HTTP/2 或 HTTP/3；
- 为静态资源设置长期缓存；
- 为 HTML 和 API 禁止不受控缓存。

## 7. 上线前检查

1. 确认商家登录地址；
2. 确认合作申请可以真实送达；
3. 确认申请提交后可在 `/admin` 查看、更新状态和导出；
4. 确认 `LEAD_FILE_PATH` 已纳入服务器备份；
5. 确认官网域名及ICP备案信息；
6. 确认途派熊和小嘿象品牌授权材料；
7. 确认全国地图城市和公开经营数据口径；
8. 确认联系电话、邮箱及企业主体；
9. 完成移动端和桌面端验收；
10. 执行 pnpm verify。
