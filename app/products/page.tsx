import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { products } from "@/data/demoContent";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-field px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-action"><ArrowLeft size={16} /> 返回首页</a>
        <header className="mt-8 max-w-3xl">
          <p className="text-sm font-bold text-action">B2 产品列表 + 产品详情页</p>
          <h1 className="mt-2 text-4xl font-black text-ink">CNC / 激光行业产品页样例</h1>
          <p className="mt-4 text-base leading-7 text-steel">把“产品很多”改成“买家知道怎么询价”：每个产品详情页都围绕参数、应用、信任和 RFQ 动作组织。</p>
        </header>
        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.slug} className="rounded-lg border border-line bg-white p-5 shadow-panel">
              <p className="text-sm font-bold text-action">{product.category}</p>
              <h2 className="mt-2 text-2xl font-black text-ink">{product.name}</h2>
              <p className="mt-2 text-sm font-bold text-steel">{product.buyer}</p>
              <p className="mt-4 text-sm leading-6 text-steel">{product.promise}</p>
              <div className="mt-5 border-t border-line pt-5">
                <h3 className="text-sm font-bold text-ink">详情页关键参数</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-steel">
                  {product.specs.map((item) => <li key={item}>- {item}</li>)}
                </ul>
              </div>
              <div className="mt-5 border-t border-line pt-5">
                <h3 className="text-sm font-bold text-ink">信任模块</h3>
                <div className="mt-3 grid gap-2">
                  {product.trust.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-steel"><CheckCircle2 size={16} className="text-action" /> {item}</div>
                  ))}
                </div>
              </div>
              <a href={`/products/${product.slug}`} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-action px-4 py-3 text-sm font-bold text-white no-underline">
                {product.cta} <ArrowRight size={16} />
              </a>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
