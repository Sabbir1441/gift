import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Gem,
  Menu,
  Phone,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import PageToggle from "../components/PageToggle";

import khalidImage from "../assets/khalid-bin-walid.png";

const navItems = ["হোম", "বই সম্পর্কে", "অফার", "রিভিউ", "অর্ডার"];

const highlights = [
  { icon: BookOpen, title: "২ খণ্ডের সিরিজ", text: "খালিদ বিন ওয়ালিদ (রাঃ)-এর জীবন, বীরত্ব ও নেতৃত্ব নিয়ে পূর্ণাঙ্গ সেট।" },
  { icon: ShieldCheck, title: "হার্ডকভার", text: "প্রিমিয়াম বাইন্ডিং, সংগ্রহে রাখার মতো সুন্দর উপস্থাপন।" },
  { icon: Star, title: "৬৪০ পৃষ্ঠা", text: "ইতিহাস, যুদ্ধকৌশল, নেতৃত্ব ও অনুপ্রেরণার সমৃদ্ধ পাঠ।" },
  { icon: Truck, title: "দ্রুত ডেলিভারি", text: "সারা বাংলাদেশে নিরাপদ কুরিয়ার ডেলিভারি সুবিধা।" },
];

const reasons = [
  "ইসলামের গৌরবময় ইতিহাস জানতে",
  "যুব সমাজের জন্য শক্তিশালী অনুপ্রেরণা",
  "সাহস, নেতৃত্ব ও কৌশলের বাস্তব শিক্ষা",
  "ব্যক্তিগত লাইব্রেরি ও উপহার হিসেবে অসাধারণ",
];

function useTilt() {
  const ref = useRef(null);
  const [style, setStyle] = useState({ transform: "perspective(1200px) rotateX(0deg) rotateY(0deg)" });

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 16;
    const rotateX = ((0.5 - y / rect.height)) * 12;
    setStyle({ transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)` });
  }

  function onLeave() {
    setStyle({ transform: "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)" });
  }

  return { ref, style, onMove, onLeave };
}

function ProductStage() {
  const { ref, style, onMove, onLeave } = useTilt();

  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[610px] sm:h-[600px] lg:h-[690px]">
      <motion.div
        className="absolute left-1/2 top-[8%] h-[58%] w-[72%] -translate-x-1/2 rounded-[45%] bg-amber-300/20 blur-[80px]"
        animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-[10%] top-[12%] h-28 w-28 rounded-[36px] border border-amber-200/20 bg-white/8 backdrop-blur-xl"
        animate={{ y: [0, -24, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[5%] top-[28%] h-20 w-20 rounded-full border border-amber-200/20 bg-amber-300/10 blur-[1px]"
        animate={{ y: [0, 30, 0], x: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-1/2 top-[4%] -translate-x-1/2 rounded-[34px] border border-amber-300/35 bg-[#7d1115] px-6 py-5 text-center shadow-[0_25px_80px_rgba(255,187,75,.25)] sm:right-[2%] sm:left-auto sm:translate-x-0"
        initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: [0, -4, 0, 4, 0] }}
        transition={{ duration: 0.8, rotate: { duration: 5, repeat: Infinity } }}
      >
        <p className="text-4xl font-black text-amber-200 sm:text-5xl">৫২%</p>
        <p className="text-xl font-black text-white">ছাড়</p>
      </motion.div>

      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={style}
        className="absolute left-1/2 top-[18%] z-10 w-[78%] -translate-x-1/2 transition-transform duration-200 will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[44px] bg-gradient-to-br from-amber-200/20 via-transparent to-[#7d1115]/25 blur-2xl" />
          <img
            src={khalidImage}
            alt="ইতিহাসের মহাবীর খালিদ বিন ওয়ালিদ বই সেট"
            className="relative z-10 w-full rounded-[34px] border border-amber-100/18 object-cover shadow-[0_45px_120px_rgba(0,0,0,.55)]"
          />
          <div className="absolute inset-0 z-20 rounded-[34px] bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,.16)_45%,transparent_60%)] opacity-60 mix-blend-screen" />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-[8%] left-1/2 h-20 w-[82%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-2xl"
        animate={{ scale: [1, 0.92, 1] }}
        transition={{ duration: 5.8, repeat: Infinity }}
      />
      <div className="absolute bottom-[10%] left-1/2 h-24 w-[78%] -translate-x-1/2 rounded-[50%] border border-amber-200/25 bg-[radial-gradient(circle,rgba(255,210,125,.24),rgba(88,36,12,.18)_55%,transparent_70%)] shadow-[0_0_70px_rgba(245,158,11,.25)]" />
    </div>
  );
}

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${(i * 29) % 100}%`,
        top: `${(i * 47) % 100}%`,
        size: 3 + (i % 5),
        delay: (i % 9) * 0.28,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-amber-200/70 shadow-[0_0_18px_rgba(255,215,130,.95)]"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -34, 0], x: [0, 10, 0], opacity: [0.12, 0.9, 0.12], scale: [1, 1.8, 1] }}
          transition={{ duration: 4.8 + (p.id % 4), repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function FeatureCard({ item, index }) {
  const { ref, style, onMove, onLeave } = useTilt();
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={style}
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.07, duration: 0.6 }}
      className="group relative overflow-hidden rounded-[32px] border border-amber-100/14 bg-white/[.055] p-6 shadow-[0_25px_80px_rgba(0,0,0,.25)] backdrop-blur-2xl will-change-transform"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,213,128,.18),transparent_32%)] opacity-0 transition group-hover:opacity-100" />
      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-200 to-yellow-500 text-[#2c1208] shadow-[0_18px_45px_rgba(245,158,11,.2)]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="relative z-10 mt-6 text-xl font-black text-amber-50">{item.title}</h3>
      <p className="relative z-10 mt-3 leading-7 text-white/62">{item.text}</p>
    </motion.div>
  );
}

export default function KhalidBinWalidLanding() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const heroY = useTransform(smooth, [0, 1], [0, -180]);
  const orbRotate = useTransform(smooth, [0, 1], [0, 120]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#0f0703] text-white selection:bg-amber-300 selection:text-[#2a1208]">
      <section className="relative min-h-screen px-4 py-5 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgba(255,197,100,.30),transparent_27%),radial-gradient(circle_at_85%_20%,rgba(126,17,21,.30),transparent_22%),linear-gradient(180deg,#231005_0%,#120703_52%,#090302_100%)]" />
        <div className="absolute inset-0 opacity-[.12] [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:64px_64px]" />
        <FloatingParticles />

        <motion.div style={{ rotate: orbRotate }} className="absolute -left-44 top-28 h-[520px] w-[520px] rounded-full border border-amber-200/10" />
        <motion.div style={{ rotate: orbRotate }} className="absolute -right-48 bottom-16 h-[560px] w-[560px] rounded-full border border-amber-200/10" />

        <nav className="relative z-30 mx-auto flex max-w-7xl items-center justify-between rounded-full border border-amber-100/15 bg-white/[.07] px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,.28)] backdrop-blur-2xl sm:px-6">
          <div className="flex items-center gap-2 text-xl font-black text-amber-100"><ShoppingBag className="h-5 w-5 text-amber-300" /> Shopway</div>
          <PageToggle />
          <div className="hidden items-center gap-7 text-sm font-semibold text-white/70 lg:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item === "হোম" ? "home" : item === "অর্ডার" ? "order" : "details"}`} className="transition hover:text-amber-200">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#order" className="hidden rounded-full bg-amber-300 px-5 py-2 text-sm font-black text-[#2b1208] shadow-[0_0_28px_rgba(245,158,11,.3)] transition hover:-translate-y-0.5 sm:inline-flex">Order Now</a>
            <button className="rounded-full border border-white/10 bg-white/8 p-2 lg:hidden"><Menu className="h-5 w-5" /></button>
          </div>
        </nav>

        <div id="home" className="relative z-10 mx-auto grid min-h-[calc(100vh-92px)] max-w-7xl items-center gap-6 py-10 lg:grid-cols-[.95fr_1.05fr]">
          <motion.div style={{ y: heroY }} className="text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/22 bg-amber-200/10 px-4 py-2 text-sm font-bold text-amber-100 lg:mx-0">
              <Sparkles className="h-4 w-4" /> Webflow-style 3D premium landing page
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="text-4xl font-black leading-[1.08] text-amber-50 sm:text-6xl xl:text-7xl">
              ইতিহাসের মহাবীর <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-100 bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(255,188,77,.18)]">খালিদ বিন ওয়ালিদ</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16 }} className="mx-auto mt-6 max-w-2xl text-base leading-8 text-amber-50/72 sm:text-lg lg:mx-0">
              দুই খণ্ডের প্রিমিয়াম হার্ডকভার সেট—ইসলামের ইতিহাস, বীরত্ব, নেতৃত্ব ও ঈমানি দৃঢ়তার এক অনন্য পাঠ।
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }} className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <a href="#order" className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-8 py-4 text-lg font-black text-[#2b1208] shadow-[0_20px_70px_rgba(245,158,11,.32)] transition hover:-translate-y-1 sm:w-auto">
                অর্ডার করুন <ChevronRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <a href="tel:01700000000" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/14 bg-white/10 px-7 py-4 font-bold text-amber-50 backdrop-blur-xl transition hover:bg-white/16 sm:w-auto">
                <Phone className="h-5 w-5" /> কল করুন
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32 }} className="mt-8 grid grid-cols-3 gap-3 text-center sm:max-w-xl lg:text-left">
              {[ ["২", "খণ্ড"], ["৬৪০", "পৃষ্ঠা"], ["৫২%", "ছাড়"] ].map(([n, t]) => (
                <div key={t} className="rounded-3xl border border-white/10 bg-white/[.07] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-xl">
                  <p className="text-2xl font-black text-amber-200">{n}</p>
                  <p className="text-xs font-semibold text-white/52">{t}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <ProductStage />
        </div>
      </section>

      <section id="details" className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#090302,#180904_45%,#0f0703)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[.35em] text-amber-300">High Class Book Experience</p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">কেন এই বইটি পড়বেন?</h2>
            <p className="mt-5 text-lg leading-8 text-white/62">প্রিমিয়াম ল্যান্ডিং পেজের মতোই এখানে প্রতিটি সেকশন 3D depth, glass effect এবং scroll animation অনুভূতি দেওয়ার জন্য তৈরি।</p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => <FeatureCard key={item.title} item={item} index={index} />)}
          </div>
        </div>
      </section>

      <section className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_48%,rgba(245,158,11,.18),transparent_34%),linear-gradient(180deg,#0f0703,#170804)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.95fr_1.05fr]">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-[42px] border border-amber-100/14 bg-white/[.055] p-5 shadow-[0_35px_110px_rgba(0,0,0,.35)] backdrop-blur-2xl">
            <div className="absolute inset-0 rounded-[42px] bg-[radial-gradient(circle_at_20%_12%,rgba(255,216,130,.16),transparent_34%)]" />
            <div className="relative overflow-hidden rounded-[34px]">
              <img src={khalidImage} alt="খালিদ বিন ওয়ালিদ বই" className="w-full scale-[1.02] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0703]/70 via-transparent to-transparent" />
            </div>
          </motion.div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[.35em] text-amber-300">Story Depth</p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">বীরত্ব, নেতৃত্ব ও ঈমানি দৃঢ়তার পাঠ</h2>
            <p className="mt-6 text-lg leading-9 text-white/66">যারা ইসলামি ইতিহাস, সাহাবীদের জীবন এবং নেতৃত্বের বাস্তব শিক্ষা ভালোবাসেন—তাদের জন্য এই বইটি একটি শক্তিশালী সংগ্রহ।</p>
            <div className="mt-8 grid gap-4">
              {reasons.map((reason, i) => (
                <motion.div key={reason} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[.06] p-5 backdrop-blur-xl">
                  <CheckCircle2 className="h-6 w-6 text-amber-300" />
                  <span className="font-bold text-amber-50">{reason}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="order" className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#170804,#080302)]" />
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[48px] border border-amber-200/18 bg-[linear-gradient(135deg,rgba(255,255,255,.11),rgba(255,255,255,.035))] p-5 shadow-[0_45px_140px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7d1115]/25 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_.92fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2 font-black text-[#2b1208]"><Gem className="h-5 w-5" /> বিশেষ অফার</div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">৫২% ছাড়ে ২ খণ্ডের সম্পূর্ণ সেট</h2>
              <p className="mt-4 text-lg leading-8 text-white/70">নাম, ফোন নম্বর ও ঠিকানা দিয়ে অর্ডার করুন। চাইলে এই ফর্মকে WooCommerce / CartFlows checkout বা WhatsApp order link-এর সাথে connect করা যাবে।</p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[32px] border border-white/10 bg-[#110704]/60 p-6">
                  <p className="text-sm font-bold text-white/45">মুদ্রিত মূল্য</p>
                  <p className="mt-1 text-3xl font-black text-white/35 line-through">১২০০ টাকা</p>
                </div>
                <div className="rounded-[32px] border border-amber-200/18 bg-amber-300/10 p-6 shadow-[0_0_55px_rgba(245,158,11,.12)]">
                  <p className="text-sm font-bold text-amber-200">অফার মূল্য</p>
                  <p className="mt-1 text-5xl font-black text-amber-300">৫৯০ টাকা</p>
                </div>
              </div>
            </div>

            <motion.form initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[36px] border border-white/10 bg-[#0f0703]/72 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-2xl sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-2xl font-black text-amber-50">অর্ডার ফর্ম</h3>
                <ShoppingCart className="h-6 w-6 text-amber-300" />
              </div>
              <input className="mb-3 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none placeholder:text-white/38 focus:border-amber-300" placeholder="আপনার নাম" />
              <input className="mb-3 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none placeholder:text-white/38 focus:border-amber-300" placeholder="মোবাইল নম্বর" />
              <textarea className="mb-3 min-h-28 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none placeholder:text-white/38 focus:border-amber-300" placeholder="পূর্ণাঙ্গ ঠিকানা" />
              <button type="button" className="group w-full rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-6 py-4 text-lg font-black text-[#2b1208] shadow-[0_18px_55px_rgba(245,158,11,.30)] transition hover:-translate-y-1">
                অর্ডার নিশ্চিত করুন <ChevronRight className="ml-1 inline h-5 w-5 transition group-hover:translate-x-1" />
              </button>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-bold text-white/60">
                <span className="rounded-2xl bg-white/7 p-3">✓ ক্যাশ অন ডেলিভারি</span>
                <span className="rounded-2xl bg-white/7 p-3">✓ নিরাপদ ডেলিভারি</span>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080302] px-4 py-10 text-center">
        <p className="text-2xl font-black text-amber-100">Shopway</p>
        <p className="mt-2 text-white/48">ইসলামি বই ও সুন্নাহ সামগ্রীর বিশ্বস্ত ঠিকানা</p>
      </footer>
    </main>
  );
}
