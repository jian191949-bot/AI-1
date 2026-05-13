import { ArrowLeft, ReceiptText } from "lucide-react";
import { quoteItems } from "@/data/demoContent";

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-field px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-action"><ArrowLeft size={16} /> 返回首页</a>
        <header className="mt-8">
          <p className="text-sm font-bold text-action">B6 报价单样例页</p>
          <h1 className="mt-2 text-4xl font-black text-ink">CNC / 激光官网改造报价结构</h1>
          <p className="mt-4 text-sm leading-7 text-steel">用于老板沟通后的正式报价：先卖 7 天交付包，范围清楚，节点清楚，方便收定金。</p>
        </header>
        <section className="mt-8 rounded-lg border border-line bg-white p-5 shadow-panel">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <ReceiptText className="text-action" size={24} />
            <div>
              <h2 className="text-2xl font-black text-ink">官网成交页改造包</h2>
              <p className="mt-1 text-sm text-steel">建议报价：¥6,800 - ¥12,800，50% 定金启动</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {quoteItems.map(([name, scope, days]) => (
              <div key={name} className="grid gap-2 rounded-md border border-line bg-field p-4 md:grid-cols-[180px_1fr_80px]">
                <div className="font-bold text-ink">{name}</div>
                <div className="text-sm leading-6 text-steel">{scope}</div>
                <div className="text-sm font-bold text-action">{days}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
