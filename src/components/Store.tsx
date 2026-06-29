const cards = [
  {
    src: "/images/store/c1.jpg",
    alt: "高端宠物洗护店接待区",
    caption: "接待区：宽敞明亮，专业咨询与预约登记。",
  },
  {
    src: "/images/store/c2.jpg",
    alt: "高端洗护护理操作区",
    caption: "护理区：标准化操作台，卫生消毒与工具分区。",
  },
  {
    src: "/images/store/c3.jpg",
    alt: "高端SPA体验区",
    caption: "SPA区：安静舒适，放松氛围与专业护理。",
  },
];

export default function Store() {
  return (
    <section id="store" className="py-14 max-w-[1120px] mx-auto px-5">
      <div className="text-center mb-9 max-w-[680px] mx-auto">
        <h2 className="text-[32px] leading-[1.3] mb-2.5">店内环境</h2>
        <p className="text-[var(--muted)] m-0 text-base">
          高端、整洁、安心：接待区、护理操作区与SPA体验区，让每一次到店都像一次护理之旅。
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
        {cards.map((card) => (
          <figure
            key={card.alt}
            className="bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden shadow-[var(--shadow)] m-0"
          >
            <img
              className="block w-full h-60 object-cover"
              src={card.src}
              alt={card.alt}
            />
            <figcaption className="px-3.5 py-3 text-[var(--muted)] text-sm">{card.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
