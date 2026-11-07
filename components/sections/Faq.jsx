import faq from "@/data/faq";
import siteConfig from "@/data/siteConfig";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";

export default function Faq() {
  if (!faq.length) return null;

  return (
    <section id="faq" className="py-24 px-6 bg-white border-t border-stone-200">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          className="mb-12 reveal-on-scroll"
          eyebrow="Good to know"
          title="Questions & policies"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 reveal-on-scroll">
            <ul className="divide-y divide-stone-200 border-y border-stone-200">
              {faq.map((item) => (
                <li key={item.q}>
                  <details className="group">
                    <summary className="list-none flex justify-between items-center gap-4 py-4 min-h-[44px] cursor-pointer text-sm font-medium text-espresso-900 hover:text-brand-700 transition-colors">
                      {item.q}
                      <Icon
                        name="chevron-down"
                        className="w-4 h-4 shrink-0 group-open:rotate-180 transition-transform"
                      />
                    </summary>
                    <p className="pb-4 text-sm font-light leading-relaxed text-stone-600">
                      {item.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal-on-scroll delay-100">
            <div className="bg-brand-50 rounded-2xl p-6 border border-brand-100">
              <h3 className="text-sm font-medium text-espresso-900 mb-4">
                Our policies
              </h3>
              <dl className="space-y-4">
                {siteConfig.policies.map((policy) => (
                  <div key={policy.title}>
                    <dt className="text-xs font-bold uppercase tracking-widest text-brand-700 mb-1">
                      {policy.title}
                    </dt>
                    <dd className="text-xs font-light leading-relaxed text-stone-600">
                      {policy.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
