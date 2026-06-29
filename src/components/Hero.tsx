export default function Hero() {
  return (
    <section className="max-w-[1120px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-7 items-center py-[42px] pb-[54px]">
      <div>
        <div className="inline-flex gap-2 items-center px-3 py-1.5 rounded-full bg-[var(--brand-soft)] text-[#065f46] text-[13px] font-semibold mb-4">
          专业洗护 · 温柔对待每一只毛孩子
        </div>
        <h1 className="text-[30px] lg:text-[44px] leading-[1.2] mb-4 tracking-[-0.02em]">
          让你的毛孩子，干净又开心
        </h1>
        <p className="mb-[22px] text-[var(--muted)] text-[17px] max-w-[520px]">
          我们提供宠物洗护、美容造型、SPA护理、皮肤养护和驱虫护理等一站式服务，让每一次到店都成为一次安心、舒适的体验。
        </p>
        <div className="flex gap-3 flex-wrap">
          <a
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[15px] bg-[var(--brand)] text-[#ecfdf5] shadow-[0_6px_18px_rgba(15,118,110,0.25)] hover:-translate-y-px transition-transform"
            href="#contact"
          >
            预约洗护
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[15px] bg-white text-[var(--brand)] border border-[#d1d5db]"
            href="#services"
          >
            查看服务
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          {[
            ["8 年", "深耕宠物洗护"],
            ["20000+", "服务毛孩子"],
            ["99%", "主人好评率"],
          ].map(([value, label]) => (
            <div
              key={value}
              className="bg-white border border-[#e5e7eb] rounded-2xl p-3.5 text-center shadow-[var(--shadow)]"
            >
              <strong className="block text-[22px] text-[var(--brand)]">{value}</strong>
              <span className="text-[var(--muted)] text-[13px]">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-[#ecfdf5] to-[#fff7ed] border border-[#e5e7eb] shadow-[var(--shadow)] min-h-[380px]">
        <img
          className="w-full h-full min-h-[380px] object-cover"
          src="/images/store/grooming.jpg"
          alt="可爱的狗狗"
        />
        <div className="absolute bottom-4 left-4 right-4 flex gap-3 z-10">
          <div className="flex-1 bg-white/90 backdrop-blur-md border border-white/70 rounded-2xl p-3">
            <strong className="text-sm">温柔洗护</strong>
            <small className="block text-[var(--muted)] text-xs">敏感肌也适用</small>
          </div>
          <div className="flex-1 bg-white/90 backdrop-blur-md border border-white/70 rounded-2xl p-3">
            <strong className="text-sm">专业造型</strong>
            <small className="block text-[var(--muted)] text-xs">按犬种/猫种定制</small>
          </div>
        </div>
      </div>
    </section>
  );
}
