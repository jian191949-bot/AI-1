"use client";

import { ArrowRight, CheckCircle2, ClipboardCheck, ExternalLink, Factory, Gauge, MessageSquareText, PackageSearch, ReceiptText, Send, Target } from "lucide-react";
import data from "@/data/factories.json";

type FactoryCase = (typeof data.cases)[number];
const demoLinks = [
  { label: "产品详情", value: "CNC/激光产品列表和详情页", href: "/products", Icon: PackageSearch },
  { label: "开发信", value: "3 封首轮触达样例", href: "/outreach", Icon: Send },
  { label: "WhatsApp", value: "老板沟通短句模板", href: "/whatsapp", Icon: MessageSquareText },
  { label: "报价单", value: "7 天官网改造报价结构", href: "/quote", Icon: ReceiptText }
];

function ScoreBar({ label, value, tone }: { label: string; value: number; tone: "before" | "after" }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">{label}</span>
        <span className={tone === "after" ? "font-bold text-action" : "font-bold text-warning"}>{value}/100</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-line">
        <div className={tone === "after" ? "h-full bg-action" : "h-full bg-warning"} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function CaseCard({ item }: { item: FactoryCase }) {
  return (
    <article className="rounded-lg border border-line bg-white p-5 shadow-panel">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-action">{item.industry}</p>
          <h3 className="mt-1 text-xl font-bold text-ink">{item.company}</h3>
          <p className="mt-2 text-sm text-steel">{item.market} · {item.status}</p>
        </div>
        <div className="rounded-md border border-line px-3 py-2 text-sm font-bold text-ink">
          +{item.scoreAfter - item.scoreBefore} 分
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <ScoreBar label="当前官网成交力" value={item.scoreBefore} tone="before" />
        <ScoreBar label="改造后演示评分" value={item.scoreAfter} tone="after" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-warning">
            <ClipboardCheck size={17} />
            诊断问题
          </div>
          <ul className="space-y-2 text-sm leading-6 text-steel">
            {item.problems.map((problem) => (
              <li key={problem}>- {problem}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-action">
            <CheckCircle2 size={17} />
            改造动作
          </div>
          <ul className="space-y-2 text-sm leading-6 text-steel">
            {item.improvements.map((improvement) => (
              <li key={improvement}>- {improvement}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-line bg-field p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-steel">改造后第一屏文案示例</p>
        <h4 className="mt-2 text-2xl font-bold text-ink">{item.demoCopy.headline}</h4>
        <p className="mt-2 text-sm leading-6 text-steel">{item.demoCopy.subhead}</p>
        <button className="mt-4 inline-flex items-center gap-2 rounded-md bg-action px-4 py-2 text-sm font-bold text-white">
          {item.demoCopy.cta}
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}

export default function DiagnosticDemo() {
  const formEndpoint =
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
    "https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID";

  return (
    <main>
      <section className="border-b border-line bg-ink text-white">
        <div className="mx-auto grid min-h-[88vh] max-w-7xl gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-sm text-white/80">
              <Factory size={17} />
              外贸工厂官网诊断成交工具
            </div>
            <h1 className="mt-8 max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              让老板看到：现在的网站为什么没询盘，改完能怎么成交
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">
              这不是 SaaS 产品原型，而是 Day 1 就能拿去约工厂老板的演示页。用预生成诊断内容，把“官网改造”从抽象服务变成可对比、可报价、可收定金的成交工具。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#cases" className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-ink">
                看诊断案例
                <ArrowRight size={17} />
              </a>
              <a href="/products" className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-bold text-white">
                产品页样例
                <PackageSearch size={17} />
              </a>
              <a href="#booking" className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-bold text-white">
                预约老板沟通
                <MessageSquareText size={17} />
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-white/12 bg-white/8 p-5 shadow-panel backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/12 pb-4">
              <div>
                <p className="text-sm text-white/60">本周成交漏斗</p>
                <h2 className="text-2xl font-bold">1 个定金目标</h2>
              </div>
              <Target className="text-white/80" size={34} />
            </div>
            <div className="mt-5 space-y-3">
              {data.pipeline.map((step) => (
                <div key={step.label} className="grid grid-cols-[56px_1fr] gap-4 rounded-md bg-white/9 p-3">
                  <div className="text-2xl font-black text-white">{step.target}</div>
                  <div>
                    <div className="font-bold">{step.label}</div>
                    <div className="mt-1 text-sm leading-5 text-white/62">{step.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-field px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
          {demoLinks.map(({ label, value, href, Icon }) => (
            <div key={label} className="rounded-lg border border-line bg-white p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-action">
                <Icon size={17} />
                {label}
              </p>
              <p className="mt-2 text-sm leading-6 text-steel">{value}</p>
              <a href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-ink">
                打开样例 <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-action"><Gauge size={18} /> 对比诊断案例</p>
            <h2 className="mt-2 text-3xl font-black text-ink">每个案例都服务于一次老板沟通</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-steel">
            真实销售时替换成目标工厂的网站截图、问题清单和改造后第一屏文案。当前数据是静态样例，用于先跑通演示闭环。
          </p>
        </div>
        <div className="grid gap-6">
          {data.cases.map((item) => (
            <CaseCard item={item} key={item.id} />
          ))}
        </div>
      </section>

      <section id="booking" className="border-t border-line bg-white px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold text-action">下一步动作</p>
            <h2 className="mt-2 text-3xl font-black text-ink">把诊断页发给老板，约 20 分钟看改造方案</h2>
            <p className="mt-4 text-sm leading-7 text-steel">
              表单先走 Formspree，收集工厂名称、网站、行业和联系方式。没有后台，没有数据库，先保证销售动作最快闭环。
            </p>
            <a href={formEndpoint} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-action">
              打开 Formspree endpoint
              <ExternalLink size={16} />
            </a>
          </div>
          <form action={formEndpoint} method="POST" className="grid gap-4 rounded-lg border border-line bg-field p-5">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-bold text-ink">
                工厂名称
                <input name="factory" required className="mt-2 w-full rounded-md border border-line bg-white px-3 py-3 font-normal outline-none focus:border-action" />
              </label>
              <label className="text-sm font-bold text-ink">
                官网地址
                <input name="website" type="url" className="mt-2 w-full rounded-md border border-line bg-white px-3 py-3 font-normal outline-none focus:border-action" />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-bold text-ink">
                行业/产品
                <input name="industry" className="mt-2 w-full rounded-md border border-line bg-white px-3 py-3 font-normal outline-none focus:border-action" />
              </label>
              <label className="text-sm font-bold text-ink">
                联系方式
                <input name="contact" required className="mt-2 w-full rounded-md border border-line bg-white px-3 py-3 font-normal outline-none focus:border-action" />
              </label>
            </div>
            <label className="text-sm font-bold text-ink">
              当前最想解决的问题
              <textarea name="problem" rows={4} className="mt-2 w-full resize-none rounded-md border border-line bg-white px-3 py-3 font-normal outline-none focus:border-action" />
            </label>
            <button className="inline-flex items-center justify-center gap-2 rounded-md bg-action px-5 py-3 text-sm font-bold text-white">
              提交诊断预约
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
