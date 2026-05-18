import { useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Crown,
  Gift,
  Heart,
  Menu,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import PageToggle from "../components/PageToggle";


import package1 from "../assets/package-1.webp";
import package2 from "../assets/package-2.webp";
import package3 from "../assets/package-3.webp";
import package4 from "../assets/package-4.webp";
import package5 from "../assets/package-5.webp";
import package6 from "../assets/package-6.webp";

const packages = [
  {
    id: 1,
    name: "Premium Gift Package 1",
    title: "প্রিমিয়াম গিফট প্যাকেজ ১",
    price: 2190,
    image: package1,
    tag: "সবচেয়ে পূর্ণাঙ্গ",
    items: ["অরিজিনাল আরবি কুরআন", "প্রিমিয়াম জায়নামাজ", "ছোটদের প্রিমিয়াম জায়নামাজ", "ডিজিটাল তাসবিহ", "প্রিমিয়াম হিজাব", "প্রিমিয়াম আতর", "তাসবিহ", "জায়তুনের মিসওয়াক", "প্রিমিয়াম টুপি", "গিফট বক্স"],
  },
  {
    id: 2,
    name: "Premium Gift Package 2",
    title: "প্রিমিয়াম গিফট প্যাকেজ ২",
    price: 1820,
    image: package2,
    tag: "জনপ্রিয় কম্বো",
    items: ["অরিজিনাল আরবি কুরআন", "প্রিমিয়াম জায়নামাজ", "ডিজিটাল তাসবিহ", "প্রিমিয়াম হিজাব", "প্রিমিয়াম আতর", "তাসবিহ", "জায়তুনের মিসওয়াক", "প্রিমিয়াম টুপি", "গিফট বক্স"],
  },
  {
    id: 3,
    name: "Premium Gift Package 3",
    title: "প্রিমিয়াম গিফট প্যাকেজ ৩",
    price: 1550,
    image: package3,
    tag: "বেস্ট ভ্যালু",
    items: ["অরিজিনাল আরবি কুরআন", "প্রিমিয়াম জায়নামাজ", "প্রিমিয়াম আতর", "তাসবিহ", "জায়তুনের মিসওয়াক", "প্রিমিয়াম টুপি", "গিফট বক্স"],
  },
  {
    id: 4,
    name: "Premium Gift Package 4",
    title: "প্রিমিয়াম গিফট প্যাকেজ ৪",
    price: 1690,
    image: package4,
    tag: "এলিগ্যান্ট সেট",
    items: ["অরিজিনাল আরবি কুরআন", "প্রিমিয়াম জায়নামাজ", "প্রিমিয়াম হিজাব", "প্রিমিয়াম আতর", "তাসবিহ", "গিফট বক্স"],
  },
  {
    id: 5,
    name: "Premium Gift Package 5",
    title: "প্রিমিয়াম গিফট প্যাকেজ ৫",
    price: 1350,
    image: package5,
    tag: "কমপ্যাক্ট প্রিমিয়াম",
    items: ["অরিজিনাল আরবি কুরআন", "প্রিমিয়াম জায়নামাজ", "ডিজিটাল তাসবিহ", "জায়তুনের মিসওয়াক", "প্রিমিয়াম টুপি", "গিফট বক্স"],
  },
  {
    id: 6,
    name: "Premium Gift Package 6",
    title: "প্রিমিয়াম গিফট প্যাকেজ ৬",
    price: 990,
    image: package6,
    tag: "স্টার্টার গিফট",
    items: ["প্রিমিয়াম জায়নামাজ", "প্রিমিয়াম হিজাব", "তাসবিহ", "গিফট বক্স"],
  },
];

const benefits = [
  { icon: Gift, title: "উপহার হোক বিশেষ", text: "প্রিয়জনকে এমন উপহার দিন, যা সৌন্দর্যের সাথে দ্বীনের কথা মনে করিয়ে দেয়।" },
  { icon: Crown, title: "প্রিমিয়াম প্যাকেজিং", text: "ডার্ক-গোল্ড থিমের elegant presentation, gifting-এর জন্য ready look।" },
  { icon: PackageCheck, title: "পছন্দমতো প্যাকেজ", text: "৬টি ready package থেকে বেছে নিন, চাইলে customize করেও নিতে পারবেন।" },
  { icon: Truck, title: "সারা দেশে ডেলিভারি", text: "কুরিয়ারের মাধ্যমে নিরাপদে আপনার ঠিকানায় পৌঁছে যাবে।" },
];

const steps = ["প্যাকেজ বেছে নিন", "নাম ও ঠিকানা দিন", "অর্ডার কনফার্ম করুন", "ঘরে বসে ডেলিভারি নিন"];

function formatPrice(price) {
  return new Intl.NumberFormat("bn-BD").format(price);
}

function useTilt(max = 12) {
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rotateY.set(((x / rect.width) - 0.5) * max * 2);
    rotateX.set(((0.5 - y / rect.height)) * max * 1.4);
  };

  const onMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return { ref, rotateX: springX, rotateY: springY, onMouseMove, onMouseLeave };
}

function ParticleField() {
  const particles = useMemo(
    () => Array.from({ length: 44 }, (_, i) => ({
      id: i,
      left: `${(i * 31) % 100}%`,
      top: `${(i * 47) % 100}%`,
      size: 2 + (i % 6),
      delay: (i % 10) * 0.22,
      duration: 4.5 + (i % 6) * 0.45,
    })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-amber-200/65 shadow-[0_0_20px_rgba(255,215,130,.9)]"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -40, 0], x: [0, 14, -6, 0], opacity: [0.05, 0.9, 0.05], scale: [0.8, 1.8, 0.8] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function MagneticButton({ children, href = "#order", className = "" }) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -4, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 px-8 py-4 text-base font-black text-[#1f0c05] shadow-[0_24px_70px_rgba(245,158,11,.35)] ${className}`}
    >
      {children}
      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
    </motion.a>
  );
}

function HeroShowcase() {
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(10);
  const [active, setActive] = useState(0);
  const selected = packages[active];

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <div className="absolute left-1/2 top-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-amber-300/15 blur-[90px]" />
      <motion.div
        className="absolute left-1/2 top-12 h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-amber-200/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-[8%] top-[18%] h-24 w-24 rounded-[30px] border border-amber-200/15 bg-white/[.06] backdrop-blur-2xl"
        animate={{ y: [0, -24, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[4%] top-[44%] h-16 w-16 rounded-full bg-[#8c1217]/30 blur-sm"
        animate={{ y: [0, 30, 0], x: [0, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative z-10 rounded-[44px] border border-amber-100/18 bg-white/[.065] p-4 shadow-[0_50px_140px_rgba(0,0,0,.55)] backdrop-blur-2xl will-change-transform sm:p-6"
      >
        <div className="absolute inset-0 rounded-[44px] bg-[radial-gradient(circle_at_18%_10%,rgba(255,223,149,.22),transparent_30%),linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.03))]" />
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[34px]"
          style={{ transform: "translateZ(60px)" }}
        >
          <img src={selected.image} alt={selected.title} className="aspect-[4/5] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0302]/82 via-transparent to-transparent" />
          <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-3">
            <span className="rounded-full border border-amber-200/25 bg-black/35 px-4 py-2 text-xs font-black text-amber-100 backdrop-blur-xl">{selected.tag}</span>
            <span className="rounded-2xl bg-[#7e1116] px-4 py-3 text-center font-black text-amber-100 shadow-[0_15px_45px_rgba(126,17,22,.45)]">
              ৳ {formatPrice(selected.price)}
            </span>
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-xs font-bold uppercase tracking-[.28em] text-amber-200/80">Shopway Islamic Gift</p>
            <h3 className="mt-2 text-2xl font-black text-white sm:text-4xl">{selected.title}</h3>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative z-20 mx-auto mt-5 grid max-w-xl grid-cols-6 gap-2">
        {packages.map((pkg, i) => (
          <button
            key={pkg.id}
            onClick={() => setActive(i)}
            className={`rounded-2xl border p-1 transition ${active === i ? "border-amber-300 bg-amber-300/14" : "border-white/10 bg-white/6 hover:border-amber-200/40"}`}
          >
            <img src={pkg.image} alt={pkg.title} className="aspect-square w-full rounded-xl object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function PackageCard({ pkg, index }) {
  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(8);
  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 54 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.06, duration: 0.62 }}
      className="group relative overflow-hidden rounded-[34px] border border-amber-100/14 bg-white/[.055] p-3 shadow-[0_30px_90px_rgba(0,0,0,.33)] backdrop-blur-2xl will-change-transform"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(255,214,128,.18),transparent_33%)] opacity-0 transition group-hover:opacity-100" />
      <div className="relative overflow-hidden rounded-[26px]" style={{ transform: "translateZ(40px)" }}>
        <img src={pkg.image} alt={pkg.title} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-transparent to-transparent" />
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-black/40 px-3 py-1.5 text-xs font-black text-amber-100 backdrop-blur-xl">{pkg.tag}</span>
          <span className="rounded-full bg-amber-300 px-3 py-1.5 text-xs font-black text-[#221005]">Package {pkg.id}</span>
        </div>
      </div>
      <div className="relative z-10 p-4" style={{ transform: "translateZ(56px)" }}>
        <h3 className="text-2xl font-black text-amber-50">{pkg.title}</h3>
        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-white/42">মূল্য</p>
            <p className="text-4xl font-black text-amber-300">৳ {formatPrice(pkg.price)}</p>
          </div>
          <a href="#order" className="rounded-2xl border border-amber-200/20 bg-amber-200/10 p-3 text-amber-200 transition hover:bg-amber-300 hover:text-[#1f0c05]">
            <ShoppingBag className="h-6 w-6" />
          </a>
        </div>
        <div className="mt-5 space-y-2">
          {pkg.items.slice(0, 5).map((item) => (
            <p key={item} className="flex items-center gap-2 text-sm text-white/64"><CheckCircle2 className="h-4 w-4 text-amber-300" /> {item}</p>
          ))}
          {pkg.items.length > 5 && <p className="text-sm font-bold text-amber-200">+ আরও {formatPrice(pkg.items.length - 5)}টি আইটেম</p>}
        </div>
      </div>
    </motion.div>
  );
}

function BenefitCard({ item, index }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[.055] p-6 backdrop-blur-2xl"
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-300/10 blur-2xl" />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-200 to-yellow-500 text-[#241004] shadow-[0_18px_45px_rgba(245,158,11,.22)]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="relative mt-6 text-xl font-black text-amber-50">{item.title}</h3>
      <p className="relative mt-3 leading-7 text-white/62">{item.text}</p>
    </motion.div>
  );
}

function CustomizeBox() {
  const products = [
    ["অরিজিনাল আরবি কুরআন", 550],
    ["প্রিমিয়াম জায়নামাজ", 550],
    ["ছোটদের প্রিমিয়াম জায়নামাজ", 450],
    ["ডিজিটাল তাসবিহ", 100],
    ["প্রিমিয়াম হিজাব", 320],
    ["প্রিমিয়াম আতর", 200],
    ["তাসবিহ", 60],
    ["জায়তুনের মিসওয়াক", 60],
    ["প্রিমিয়াম টুপি", 100],
    ["গিফট বক্স", 60],
  ];

  const [selected, setSelected] = useState([0, 1, 5, 6, 9]);
  const total = selected.reduce((sum, i) => sum + products[i][1], 0);

  return (
    <section className="relative px-4 py-20 sm:px-6 lg:px-10">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#100603,#1b0b05)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.35em] text-amber-300">Customize Your Gift</p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">নিজের পছন্দমতো গিফট বক্স সাজান</h2>
          <p className="mt-5 text-lg leading-8 text-white/64">Ready package না চাইলে নিজের মতো item select করে gift box বানাতে পারবেন। নিচের configurator শুধু landing page demo; real checkout-এ এগুলো cart item হিসেবে connect করা যাবে।</p>
          <div className="mt-7 rounded-[36px] border border-amber-100/14 bg-white/[.055] p-6 backdrop-blur-2xl">
            <p className="text-sm font-bold uppercase tracking-[.22em] text-white/42">বর্তমান মোট</p>
            <p className="mt-2 text-6xl font-black text-amber-300">৳ {formatPrice(total)}</p>
            <MagneticButton href="#order" className="mt-6 w-full sm:w-auto">এই কম্বো অর্ডার করুন</MagneticButton>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {products.map(([name, price], i) => {
            const active = selected.includes(i);
            return (
              <motion.button
                key={name}
                onClick={() => setSelected((prev) => active ? prev.filter((x) => x !== i) : [...prev, i])}
                whileHover={{ y: -3 }}
                className={`flex items-center justify-between gap-4 rounded-3xl border p-4 text-left transition ${active ? "border-amber-300/45 bg-amber-300/12" : "border-white/10 bg-white/[.05] hover:border-amber-200/25"}`}
              >
                <div>
                  <p className="font-black text-amber-50">{name}</p>
                  <p className="mt-1 text-sm font-bold text-amber-200">৳ {formatPrice(price)}</p>
                </div>
                <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? "bg-amber-300 text-[#211004]" : "bg-white/8 text-white/60"}`}>
                  {active ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function GiftPackagesLanding() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });
  const heroTextY = useTransform(smooth, [0, 0.45], [0, -130]);
  const bgRotate = useTransform(smooth, [0, 1], [0, 160]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#090302] text-white selection:bg-amber-300 selection:text-[#211004]">
      <section id="home" className="relative min-h-screen px-4 py-5 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(245,158,11,.26),transparent_28%),radial-gradient(circle_at_86%_20%,rgba(130,18,23,.32),transparent_24%),linear-gradient(180deg,#1c0c05_0%,#0d0402_60%,#070201_100%)]" />
        <div className="absolute inset-0 opacity-[.12] [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:70px_70px]" />
        <ParticleField />
        <motion.div style={{ rotate: bgRotate }} className="absolute -left-56 top-24 h-[620px] w-[620px] rounded-full border border-amber-200/10" />
        <motion.div style={{ rotate: bgRotate }} className="absolute -right-64 bottom-10 h-[700px] w-[700px] rounded-full border border-amber-200/10" />

        <nav className="relative z-30 mx-auto flex max-w-7xl items-center justify-between rounded-full border border-amber-100/15 bg-white/[.07] px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,.28)] backdrop-blur-2xl sm:px-6">
          <div className="flex items-center gap-2 text-xl font-black text-amber-100"><ShoppingBag className="h-5 w-5 text-amber-300" /> Shopway</div>
          <PageToggle />
          <div className="hidden items-center gap-7 text-sm font-semibold text-white/68 lg:flex">
            {["হোম", "প্যাকেজ", "কাস্টমাইজ", "কেন কিনবেন", "অর্ডার"].map((item) => (
              <a key={item} href={item === "প্যাকেজ" ? "#packages" : item === "কাস্টমাইজ" ? "#customize" : item === "অর্ডার" ? "#order" : "#home"} className="transition hover:text-amber-200">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href="#order" className="hidden rounded-full bg-amber-300 px-5 py-2 text-sm font-black text-[#211004] shadow-[0_0_28px_rgba(245,158,11,.32)] transition hover:-translate-y-0.5 sm:inline-flex">Order Now</a>
            <button className="rounded-full border border-white/10 bg-white/8 p-2 lg:hidden"><Menu className="h-5 w-5" /></button>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-92px)] max-w-7xl items-center gap-8 py-12 lg:grid-cols-[.86fr_1.14fr]">
          <motion.div style={{ y: heroTextY }} className="text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/22 bg-amber-200/10 px-4 py-2 text-sm font-bold text-amber-100 lg:mx-0">
              <Sparkles className="h-4 w-4" /> Next-level 3D Webflow style landing page
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="text-4xl font-black leading-[1.06] text-amber-50 sm:text-6xl xl:text-7xl">
              প্রিমিয়াম ইসলামিক <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-100 bg-clip-text text-transparent">গিফট প্যাকেজ</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mx-auto mt-6 max-w-2xl text-base leading-8 text-amber-50/72 sm:text-lg lg:mx-0">
              কুরআন, জায়নামাজ, তাসবিহ, আতর, হিজাব, টুপি ও সুন্নাহ আইটেম দিয়ে সাজানো high-class gift box — প্রিয়জনের জন্য অর্থবহ, সুন্দর ও স্মরণীয় উপহার।
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <MagneticButton>প্যাকেজ দেখুন</MagneticButton>
              <a href="tel:01700000000" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/14 bg-white/10 px-7 py-4 font-bold text-amber-50 backdrop-blur-xl transition hover:bg-white/16 sm:w-auto"><Phone className="h-5 w-5" /> কল করুন</a>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="mt-8 grid grid-cols-3 gap-3 text-center sm:max-w-xl lg:text-left">
              {[["৬", "Ready Package"], ["৯৯০+", "Starting Price"], ["১০+", "Sunnah Items"]].map(([n, t]) => (
                <div key={t} className="rounded-3xl border border-white/10 bg-white/[.07] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-xl">
                  <p className="text-2xl font-black text-amber-200">{n}</p>
                  <p className="text-xs font-semibold text-white/52">{t}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <HeroShowcase />
        </div>
      </section>

      <section className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#070201,#120603)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[.35em] text-amber-300">Why This Gift</p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">উপহার শুধু জিনিস নয়, অনুভূতি</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, index) => <BenefitCard key={item.title} item={item} index={index} />)}
          </div>
        </div>
      </section>

      <section id="packages" className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(245,158,11,.18),transparent_26%),linear-gradient(180deg,#120603,#0a0301)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[.35em] text-amber-300">Premium Packages</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">৬টি প্রিমিয়াম গিফট প্যাকেজ</h2>
              <p className="mt-4 text-lg leading-8 text-white/62">প্রতিটি প্যাকেজের জন্য 3D hover, image depth, premium card animation এবং conversion-focused CTA রাখা হয়েছে।</p>
            </div>
            <MagneticButton href="#order" className="w-full sm:w-auto">অর্ডার করুন</MagneticButton>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {packages.map((pkg, index) => <PackageCard key={pkg.id} pkg={pkg} index={index} />)}
          </div>
        </div>
      </section>

      <section className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a0301,#130704)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative grid grid-cols-2 gap-4">
            {packages.slice(0, 4).map((pkg, i) => (
              <motion.div key={pkg.id} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: i % 2 ? 28 : 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="overflow-hidden rounded-[30px] border border-amber-100/12 bg-white/[.055] p-2 shadow-[0_25px_80px_rgba(0,0,0,.28)]">
                <img src={pkg.image} alt={pkg.title} className="aspect-[4/5] w-full rounded-[24px] object-cover" />
              </motion.div>
            ))}
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[.35em] text-amber-300">3D Visual Story</p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">ডার্ক, গোল্ডেন, প্রিমিয়াম — exactly product vibe</h2>
            <p className="mt-6 text-lg leading-9 text-white/66">এই landing page আপনার product image-এর dark luxury tone ধরে তৈরি করা হয়েছে। Webflow type animation feel দিতে floating layers, parallax movement, hover tilt, glass cards, glow rings এবং scroll reveal use করা হয়েছে।</p>
            <div className="mt-8 space-y-4">
              {steps.map((step, i) => (
                <motion.div key={step} initial={{ opacity: 0, x: 34 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[.055] p-5 backdrop-blur-2xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300 text-lg font-black text-[#211004]">{formatPrice(i + 1)}</span>
                  <span className="font-black text-amber-50">{step}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="customize"><CustomizeBox /></div>

      <section id="order" className="relative px-4 py-20 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(245,158,11,.16),transparent_32%),linear-gradient(180deg,#1b0b05,#070201)]" />
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[48px] border border-amber-200/18 bg-[linear-gradient(135deg,rgba(255,255,255,.11),rgba(255,255,255,.035))] p-5 shadow-[0_45px_140px_rgba(0,0,0,.48)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#7d1115]/25 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_.92fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2 font-black text-[#211004]"><Heart className="h-5 w-5" /> প্রিয়জনের জন্য অর্থবহ উপহার</div>
              <h2 className="mt-5 text-3xl font-black leading-tight text-amber-50 sm:text-5xl">আজই আপনার পছন্দের গিফট প্যাকেজ অর্ডার করুন</h2>
              <p className="mt-4 text-lg leading-8 text-white/70">নাম, ফোন নম্বর, ঠিকানা ও প্যাকেজ সিলেক্ট করুন। চাইলে এই form WooCommerce checkout, WhatsApp, Messenger বা custom backend API-এর সাথে connect করা যাবে।</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  [ShieldCheck, "বিশ্বস্ত পণ্য", "Quality checked items"],
                  [Truck, "দ্রুত ডেলিভারি", "সারা বাংলাদেশে"],
                  [PackageCheck, "প্রিমিয়াম প্যাকেজিং", "Gift-ready box"],
                  [Star, "৬টি প্যাকেজ", "Budget অনুযায়ী"],
                ].map(([Icon, title, text]) => (
                  <div key={title} className="rounded-3xl border border-white/10 bg-[#110704]/55 p-5">
                    <Icon className="h-6 w-6 text-amber-300" />
                    <p className="mt-3 font-black text-amber-50">{title}</p>
                    <p className="mt-1 text-sm text-white/48">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.form initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[36px] border border-white/10 bg-[#0f0703]/76 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] backdrop-blur-2xl sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-2xl font-black text-amber-50">অর্ডার ফর্ম</h3>
                <ShoppingBag className="h-6 w-6 text-amber-300" />
              </div>
              <input className="mb-3 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none placeholder:text-white/38 focus:border-amber-300" placeholder="আপনার নাম" />
              <input className="mb-3 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none placeholder:text-white/38 focus:border-amber-300" placeholder="মোবাইল নম্বর" />
              <select className="mb-3 w-full rounded-2xl border border-white/10 bg-[#1a0b05] px-4 py-4 text-white outline-none focus:border-amber-300">
                {packages.map((pkg) => <option key={pkg.id}>{pkg.title} — ৳ {formatPrice(pkg.price)}</option>)}
              </select>
              <textarea className="mb-3 min-h-28 w-full rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-white outline-none placeholder:text-white/38 focus:border-amber-300" placeholder="পূর্ণাঙ্গ ঠিকানা" />
              <button type="button" className="group w-full rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 px-6 py-4 text-lg font-black text-[#211004] shadow-[0_18px_55px_rgba(245,158,11,.30)] transition hover:-translate-y-1">
                অর্ডার নিশ্চিত করুন <ChevronRight className="ml-1 inline h-5 w-5 transition group-hover:translate-x-1" />
              </button>
              <p className="mt-4 text-center text-sm text-white/45">ডেমো ফর্ম — real project-এ checkout/API connect করতে হবে।</p>
            </motion.form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#070201] px-4 py-10 text-center">
        <p className="text-2xl font-black text-amber-100">Shopway</p>
        <p className="mt-2 text-white/48">ইসলামি বই ও সুন্নাহ সামগ্রীর বিশ্বস্ত ঠিকানা</p>
      </footer>
    </main>
  );
}
