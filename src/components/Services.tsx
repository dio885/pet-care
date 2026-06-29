const services = [
  { icon: "🛁", title: "基础洗护", desc: "深度清洁、耳道清理、指甲修剪、肛腺护理，保持干净健康状态。" },
  { icon: "✂️", title: "美容造型", desc: "根据品种特征与主人喜好，提供标准造型和个性化设计。" },
  { icon: "🧴", title: "皮肤养护", desc: "针对干燥、掉毛、红疹等问题，提供药浴、保湿、舒缓护理。" },
  { icon: "🧖", title: "SPA放松", desc: "温和按摩、香薰舒缓、深层滋养毛发，帮助缓解紧张情绪。" },
  { icon: "🐾", title: "猫咪专区", desc: "独立安静空间，降低应激反应，采用猫咪专用洗护流程。" },
  { icon: "🛡️", title: "驱虫护理", desc: "体外驱虫、皮肤检查和健康建议，帮助主人提前预防问题。" },
];

export default function Services() {
  return (
    <section id="services" className="py-14 max-w-[1120px] mx-auto px-5">
      <div className="text-center mb-9 max-w-[680px] mx-auto">
        <h2 className="text-[32px] leading-[1.3] mb-2.5">我们能帮毛孩子做什么</h2>
        <p className="text-[var(--muted)] m-0 text-base">从日常清洁到精致造型，全流程温柔、规范、可溯源。</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-[var(--card)] border border-[#e5e7eb] rounded-[20px] p-[22px] shadow-[var(--shadow)] hover:translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)] transition-all"
          >
            <div className="w-[46px] h-[46px] rounded-[14px] flex items-center justify-center text-[22px] mb-3 bg-[var(--brand-soft)] text-[var(--brand)]">
              {s.icon}
            </div>
            <h3 className="m-0 mb-2 text-lg">{s.title}</h3>
            <p className="m-0 text-[var(--muted)] text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
