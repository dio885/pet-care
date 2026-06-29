export default function Footer() {
  return (
    <footer className="pt-9 pb-6 border-t border-[#e5e7eb] mt-7.5 max-w-[1120px] mx-auto px-5">
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr] gap-6">
        <div>
          <div className="flex items-center gap-2.5 font-bold text-[22px] text-[var(--brand)] mb-2.5">
            <div className="w-9 h-9 rounded-full bg-[var(--brand-soft)] flex items-center justify-center text-lg">🐾</div>
            萌宠洗护
          </div>
          <p className="text-[var(--muted)] text-sm">专注于宠物洗护与美容服务，温柔对待每一只毛孩子。</p>
        </div>
        <div>
          <h4 className="m-0 mb-2.5 text-base">导航</h4>
          <ul className="p-0 m-0 list-none">
            {[
              ["#services", "服务项目"],
              ["#pricing", "价格说明"],
              ["#steps", "洗护流程"],
              ["#store", "店内环境"],
              ["#about", "关于我们"],
            ].map(([href, label]) => (
              <li key={href} className="mb-2">
                <a className="text-[var(--muted)] text-sm" href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="m-0 mb-2.5 text-base">联系方式</h4>
          <ul className="p-0 m-0 list-none text-[var(--muted)] text-sm">
            <li className="mb-2">电话：400-123-4567</li>
            <li className="mb-2">微信：mengchongcare</li>
            <li className="mb-2">地址：星城市花园路 128 号 2 楼</li>
            <li className="mb-2">营业时间：09:00 - 20:00</li>
          </ul>
        </div>
      </div>
      <div className="mt-6 text-[13px] text-[var(--muted)] text-center">
        &copy; 2026 萌宠洗护. All rights reserved.
      </div>
    </footer>
  );
}
