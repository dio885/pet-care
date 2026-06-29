const plans = [
  {
    name: "基础洗护",
    price: "¥89",
    popular: false,
    items: ["全身清洁洗护", "耳道清洁", "指甲修剪", "吹干梳理"],
  },
  {
    name: "精致美容套餐",
    price: "¥199",
    popular: true,
    items: ["包含基础洗护全部内容", "美容造型设计", "毛发深层滋养", "脚底毛与腹毛精修"],
  },
  {
    name: "SPA养护套餐",
    price: "¥299",
    popular: false,
    items: ["包含精致美容全部内容", "SPA按摩护理", "皮肤舒缓养护", "香薰放松体验"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-14 max-w-[1120px] mx-auto px-5">
      <div className="text-center mb-9 max-w-[680px] mx-auto">
        <h2 className="text-[32px] leading-[1.3] mb-2.5">透明价格，安心选择</h2>
        <p className="text-[var(--muted)] m-0 text-base">所有价格明码标价，不会临时加价。根据宠物体重和服务内容报价。</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`bg-white border rounded-[20px] p-6 flex flex-col gap-3.5 shadow-[var(--shadow)] relative overflow-hidden ${
              p.popular ? "border-[var(--brand)] shadow-[0_10px_36px_rgba(15,118,110,0.18)]" : "border-[#e5e7eb]"
            }`}
          >
            {p.popular && (
              <div className="absolute top-4 -right-[30px] rotate-[40deg] bg-[var(--accent)] text-white text-xs font-bold py-1 px-10">
                推荐
              </div>
            )}
            <h3 className="m-0 text-xl">{p.name}</h3>
            <div className="text-[36px] font-extrabold text-[var(--brand)]">
              {p.price} <small className="text-sm font-semibold text-[var(--muted)]">起</small>
            </div>
            <ul className="m-0 pl-[18px] text-[#374151]">
              {p.items.map((item) => (
                <li key={item} className="mb-2 text-sm">{item}</li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[15px] mt-auto ${
                p.popular
                  ? "bg-[var(--brand)] text-[#ecfdf5] shadow-[0_6px_18px_rgba(15,118,110,0.25)]"
                  : "bg-white text-[var(--brand)] border border-[#d1d5db]"
              }`}
            >
              预约此服务
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
