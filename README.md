# 工厂官网诊断成交 Demo v2

技术栈按 v2 计划压到最低：

- Next.js App Router
- Tailwind CSS
- 静态 JSON 内容
- Formspree 表单
- Vercel 部署

## 本地启动

```bash
cd demo-v2
npm install
npm run dev
```

打开 `http://localhost:3000`。

## Formspree

创建 Formspree 表单后，在 Vercel 或本地 `.env.local` 设置：

```bash
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxx
```

未设置时页面会使用占位地址 `https://formspree.io/f/your-form-id`。

## 内容数据

诊断案例和销售漏斗在 `data/factories.json`。DeepSeek 产出的内容资产包可以先转成这个结构，不需要接 AI API。
