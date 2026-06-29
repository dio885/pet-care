export default function Header() {
  return (
    <>
      <div className="bg-[var(--brand)] text-[#ecfdf5] text-sm py-2">
        <div className="max-w-[1120px] mx-auto px-5 flex justify-between gap-3 flex-wrap">
          <div>营业时间：周一至周日 09:00 - 20:00</div>
          <div>电话：400-123-4567 | 微信：mengchongcare</div>
        </div>
      </div>
      <header className="sticky top-0 z-50 bg-[rgba(250,248,245,0.9)] backdrop-blur-[10px] border-b border-[#e5e7eb]">
        <div className="max-w-[1120px] mx-auto px-5 flex items-center justify-between gap-4 py-3.5">
          <a className="flex items-center gap-2.5 font-bold text-[22px] text-[var(--brand)]" href="#">
            <div className="w-9 h-9 rounded-full bg-[var(--brand-soft)] flex items-center justify-center text-lg">🐾</div>
            萌宠洗护
          </a>
          <ul className="hidden md:flex items-center gap-5 list-none m-0 p-0">
            {[
              ["#services", "服务"],
              ["#pricing", "价格"],
              ["#steps", "流程"],
              ["#store", "环境"],
              ["#about", "关于我们"],
              ["#contact", "预约"],
            ].map(([href, label]) => (
              <li key={href}>
                <a className="px-2.5 py-2 rounded-lg text-[#374151] text-[15px] hover:bg-[#f3f4f6]" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[15px] bg-[var(--brand)] text-[#ecfdf5] shadow-[0_6px_18px_rgba(15,118,110,0.25)] hover:-translate-y-px transition-transform"
            href="#contact"
          >
            立即预约
          </a>
        </div>
      </header>
    </>
  );
}
