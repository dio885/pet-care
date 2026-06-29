"use client";

import { useState } from "react";

const highlights = ["持证美容师团队", "一宠一消毒流程", "敏感肌专属方案", "全程可视化服务"];

export default function About() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="about" className="py-14 max-w-[1120px] mx-auto px-5">
      <div className="text-center mb-9 max-w-[680px] mx-auto">
        <h2 className="text-[32px] leading-[1.3] mb-2.5">关于我们</h2>
        <p className="text-[var(--muted)] m-0 text-base">一家认真对待每一只毛孩子的本地宠物洗护店。</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* About */}
        <div className="bg-white border border-[#e5e7eb] rounded-[22px] p-6 shadow-[var(--shadow)]">
          <h3 className="m-0 mb-3">为什么选择萌宠洗护？</h3>
          <p className="text-[var(--muted)] m-0 mb-3.5 text-[15px]">
            我们相信，洗护不仅是让宠物变干净，更是守护它们健康和情绪的重要环节。我们用耐心、专业和温柔，让每一次服务都值得信赖。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
            {highlights.map((h) => (
              <div key={h} className="bg-[var(--brand-soft)] p-3 rounded-[14px] text-sm text-[#065f46] font-semibold">
                {h}
              </div>
            ))}
          </div>
        </div>
        {/* Contact */}
        <div id="contact" className="bg-white border border-[#e5e7eb] rounded-[22px] p-6 shadow-[var(--shadow)]">
          <h3 className="m-0 mb-3">在线预约</h3>
          <p className="text-[var(--muted)] m-0 mb-3.5 text-[15px]">填写信息后，我们会在 1 小时内联系确认预约时间。</p>
          {submitted ? (
            <div className="text-center py-8 text-[var(--brand)] font-semibold text-lg">
              ✅ 预约已提交，我们会尽快联系您！
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid gap-3"
            >
              <div className="grid gap-1.5">
                <label className="text-sm font-semibold text-[#374151]" htmlFor="name">主人姓名</label>
                <input id="name" type="text" placeholder="请输入姓名" required />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-semibold text-[#374151]" htmlFor="phone">联系电话</label>
                <input id="phone" type="tel" placeholder="请输入手机号" required />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-semibold text-[#374151]" htmlFor="pet">宠物类型</label>
                <select id="pet">
                  <option>狗狗</option>
                  <option>猫咪</option>
                  <option>其他</option>
                </select>
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-semibold text-[#374151]" htmlFor="service">需要的服务</label>
                <select id="service">
                  <option>基础洗护</option>
                  <option>精致美容套餐</option>
                  <option>SPA养护套餐</option>
                </select>
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-semibold text-[#374151]" htmlFor="note">备注</label>
                <textarea id="note" placeholder="如宠物年龄、品种、皮肤情况等" />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-semibold text-[15px] bg-[var(--accent)] text-white shadow-[0_6px_18px_rgba(249,115,22,0.25)] hover:-translate-y-px transition-transform cursor-pointer border-none"
              >
                提交预约
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
