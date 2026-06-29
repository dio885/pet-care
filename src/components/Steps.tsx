const steps = [
  { num: "1", title: "预约到店", desc: "线上预约时间，到店后登记宠物信息和需求。" },
  { num: "2", title: "健康检查", desc: "检查皮肤状态、毛发情况，确认适合的洗护方案。" },
  { num: "3", title: "温柔洗护", desc: "专业美容师操作，全程温柔对待，实时沟通进展。" },
  { num: "4", title: "完成交付", desc: "检查成品效果，交付给主人，并提供护理建议。" },
];

export default function Steps() {
  return (
    <section id="steps" className="py-14 max-w-[1120px] mx-auto px-5">
      <div className="text-center mb-9 max-w-[680px] mx-auto">
        <h2 className="text-[32px] leading-[1.3] mb-2.5">洗护流程，清晰透明</h2>
        <p className="text-[var(--muted)] m-0 text-base">每一步都让主人放心，让毛孩子舒适。</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5 text-center">
        {steps.map((s) => (
          <div key={s.num} className="bg-white border border-[#e5e7eb] rounded-[20px] p-[22px] shadow-[var(--shadow)]">
            <div className="w-9 h-9 rounded-full bg-[var(--brand)] text-white inline-flex items-center justify-center font-extrabold mb-3">
              {s.num}
            </div>
            <h3 className="m-0 mb-2 text-[17px]">{s.title}</h3>
            <p className="m-0 text-[var(--muted)] text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
