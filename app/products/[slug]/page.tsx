import { ArrowLeft, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { products } from "@/data/demoContent";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-white px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <a href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-action"><ArrowLeft size={16} /> Back to Products</a>

        <header className="mt-8">
          <p className="text-sm font-bold text-action">{product.category}</p>
          <h1 className="mt-2 text-4xl font-black text-ink">{product.name}</h1>
          <p className="mt-3 text-lg font-semibold text-steel">For: {product.buyer}</p>
          <p className="mt-4 text-base leading-7 text-steel max-w-2xl">{product.promise}</p>
        </header>

        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-black text-ink"><FileText size={20} className="text-action" /> Technical Specifications</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2 rounded-md border border-line bg-field px-4 py-3 text-sm text-steel">
                <CheckCircle2 size={16} className="text-action shrink-0" /> {spec}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-black text-ink"><ShieldCheck size={20} className="text-action" /> Quality & Trust</h2>
          <div className="mt-4 grid gap-3">
            {product.trust.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-md border border-line bg-field px-4 py-3 text-sm text-steel">
                <CheckCircle2 size={16} className="text-action shrink-0" /> {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-lg border-2 border-action bg-action/5 p-6 text-center">
          <h2 className="text-2xl font-black text-ink">Ready to Inquire?</h2>
          <p className="mt-2 text-sm leading-6 text-steel max-w-xl mx-auto">
            Send us your requirements — drawings, material, quantity, and target delivery date. We respond within 24 hours with a detailed quote.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="/#booking" className="inline-flex items-center gap-2 rounded-md bg-action px-5 py-3 text-sm font-bold text-white no-underline">
              Submit RFQ <ArrowLeft size={16} className="rotate-180" />
            </a>
            <span className="text-sm text-steel">or WhatsApp: +86-xxx-xxxx-xxxx</span>
          </div>
        </section>
      </div>
    </main>
  );
}
