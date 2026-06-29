const reviews = [
  {
    text: "我家柴犬很怕洗澡，但这里的美容师特别耐心，洗完以后毛发很蓬松、香香的，下次还来！",
    user: "— 柴犬麻麻·李女士",
  },
  {
    text: "猫咪洗澡一直让我头疼，这次专门试了猫咪专区，明显没那么应激，效果很好。",
    user: "— 布偶家长·王先生",
  },
  {
    text: "价格透明，服务专业，而且会主动告诉我皮肤状况，感觉非常负责。",
    user: "— 金毛家长·赵女士",
  },
];

export default function Reviews() {
  return (
    <section className="py-14 max-w-[1120px] mx-auto px-5">
      <div className="text-center mb-9 max-w-[680px] mx-auto">
        <h2 className="text-[32px] leading-[1.3] mb-2.5">主人们怎么说</h2>
        <p className="text-[var(--muted)] m-0 text-base">真实好评，来自身边的毛孩子家长。</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
        {reviews.map((r) => (
          <div key={r.user} className="bg-white border border-[#e5e7eb] rounded-[18px] p-5 shadow-[var(--shadow)]">
            <div className="text-[#f59e0b] mb-2.5">★★★★★</div>
            <p className="text-[#374151] text-[15px] m-0 mb-3.5">{r.text}</p>
            <div className="text-sm text-[var(--muted)]">{r.user}</div>
          </div>
        ))}
      </div>
      {/* CTA */}
      <div className="bg-gradient-to-br from-[#0f766e] to-[#14b8a6] rounded-3xl p-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-4 items-center mt-5 text-white">
        <div>
          <h3 className="m-0 mb-2 text-[26px]">现在就给毛孩子安排一次舒适洗护吧</h3>
          <p className="m-0 text-[#d1fae5]">提前预约可优先安排时间，到店不排队。</p>
        </div>
        <div className="text-right">
          <a
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[15px] bg-white text-[var(--brand)]"
            href="#contact"
          >
            立即预约
          </a>
        </div>
      </div>
    </section>
  );
}
