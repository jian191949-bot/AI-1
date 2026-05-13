import { ArrowLeft, Send } from "lucide-react";
import { outreachEmails } from "@/data/demoContent";

export default function OutreachPage() {
  return (
    <main className="min-h-screen bg-field px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-action"><ArrowLeft size={16} /> 返回首页</a>
        <header className="mt-8">
          <p className="text-sm font-bold text-action">B4 开发信展示页</p>
          <h1 className="mt-2 text-4xl font-black text-ink">CNC / 激光开发信首轮样例</h1>
        </header>
        <section className="mt-8 grid gap-5">
          {outreachEmails.map((email) => (
            <article key={email.subject} className="rounded-lg border border-line bg-white p-5 shadow-panel">
              <div className="flex items-start gap-3">
                <Send className="mt-1 text-action" size={20} />
                <div>
                  <h2 className="text-xl font-black text-ink">{email.subject}</h2>
                  <p className="mt-2 text-sm leading-6 text-steel">{email.preview}</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm leading-6 text-steel">
                {email.body.map((line) => <li key={line}>- {line}</li>)}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
