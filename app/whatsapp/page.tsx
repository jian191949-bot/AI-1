import { ArrowLeft, MessageSquareText } from "lucide-react";
import { whatsappTemplates } from "@/data/demoContent";

export default function WhatsAppPage() {
  return (
    <main className="min-h-screen bg-field px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-action"><ArrowLeft size={16} /> 返回首页</a>
        <header className="mt-8">
          <p className="text-sm font-bold text-action">B5 WhatsApp 回复展示页</p>
          <h1 className="mt-2 text-4xl font-black text-ink">老板沟通短句模板</h1>
        </header>
        <section className="mt-8 grid gap-4">
          {whatsappTemplates.map((item, index) => (
            <article key={item} className="rounded-lg border border-line bg-white p-5 shadow-panel">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-action text-sm font-black text-white">{index + 1}</div>
                <div>
                  <MessageSquareText size={19} className="text-action" />
                  <p className="mt-3 text-base leading-8 text-ink">{item}</p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
