import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { Enter, Phone, Reveal } from "@/components/motion";
import { StoreButtons } from "@/components/StoreButtons";
import { site } from "@/lib/site";
import business from "@/public/img/business-dashboard.png";
import chat from "@/public/img/phone-chat.png";
import discover from "@/public/img/phone-discover.png";
import gift from "@/public/img/phone-gift.png";

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "calendar", title: "Add your birthday", text: "Sign up with your phone, pick your region and enter your date of birth." },
  { icon: "users", title: "Meet your mates", text: "See everyone who shares your day, then filter by year, country or city." },
  { icon: "cake", title: "Celebrate together", text: "Chat, call, join birthday clubs and send gifts when the day comes." },
];

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: "chat", title: "Chat and calls", text: "Message, voice call and video call your mates, even on slow networks." },
  { icon: "gift", title: "Birthday gifts", text: "Send a cake, flowers or a Diamond Royale. Gifts arrive right in the chat." },
  { icon: "users", title: "Birthday clubs", text: "Join the club for your date or create a group for your city and friends." },
  { icon: "cake", title: "Wishes on the day", text: "Get birthday wishes from mates worldwide, all in one place on your day." },
  { icon: "pin", title: "Celebrate marketplace", text: "Order cakes, book venues and decor from trusted local businesses." },
  { icon: "lock", title: "Safe by design", text: "18+ only, birthdays locked at sign-up, block and report, and you choose who can call." },
];

const PLANS = [["Monthly", "₦1,500"], ["3 months", "₦4,000"], ["12 months", "₦12,000"]];

const FAQS = [
  ["Is BornMate free?", "Yes. Joining, matching and chatting with your connections is free. Premium adds unlimited matches and extra filters."],
  ["Who can I call?", "Only mates you’re connected with. You can limit calls to Premium mates or turn them off in Privacy and calls."],
  ["How do gifts work?", "Pick a gift in the app and pay through the App Store or Google Play. It appears in your mate’s chat for them to open."],
  ["Can I change my birthday?", "No. Your date of birth decides your matches, so it’s locked after sign-up. Contact support if it’s wrong."],
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero-row">
          <div>
            <Enter><p className="eyebrow">CONNECTED FOR LIFE</p></Enter>
            <Enter index={1}><h1>Meet the people born on your day</h1></Enter>
            <Enter index={2}><p className="hero-lead">{site.description}</p></Enter>
            <Enter index={3}><StoreButtons /></Enter>
            <Enter index={4}><p className="hero-note">Free to join · iOS and Android · 18+</p></Enter>
          </div>
          <div className="phones">
            <Phone className="phone phone-1" rotate={6} index={1}><Image src={discover} alt="The Discover screen, showing people who share a 23 August birthday" sizes="262px" quality={90} placeholder="blur" decoding="sync" preload /></Phone>
            <Phone className="phone phone-2" index={0}><Image src={chat} alt="A chat between two birthday mates, with a birthday wish waiting to be opened" sizes="262px" quality={90} placeholder="blur" decoding="sync" preload /></Phone>
            <Phone className="phone phone-3" rotate={-6} index={2}><Image src={gift} alt="A Big Cake gift opened in the app" sizes="262px" quality={90} placeholder="blur" decoding="sync" preload /></Phone>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="section" id="how-it-works">
          <Reveal>
            <h2 className="section-title">How it works</h2>
            <p className="section-sub">Three steps to your birthday crew</p>
          </Reveal>
          <div className="grid3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} index={i} className="step" lift>
                <span className="step-icon"><Icon name={s.icon} size={28} /></span>
                <span className="step-n">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section" id="features">
          <Reveal><h2 className="section-title">Everything for your birthday, in one app</h2></Reveal>
          <div className="grid3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} index={i % 3} className="feature" lift>
                <span className="feature-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="premium" id="premium">
          <Reveal>
            <h2>BornMate Premium</h2>
            <p className="premium-lead">Unlimited matches, see who visited you, country and city filters, Premium-only groups and no ads.</p>
          </Reveal>
          <div>
            <div className="plans">
              {PLANS.map(([label, price], i) => <Reveal key={label} index={i} className={i === 0 ? "plan plan-hot" : "plan"}>{label}<b>{price}</b></Reveal>)}
            </div>
            <p className="fine">Prices for Nigeria. Other regions are charged in their local currency.</p>
          </div>
        </section>

        <section className="business" id="businesses">
          <Reveal className="business-text">
            <p className="eyebrow">FOR BUSINESSES</p>
            <h2>Sell to people on their birthday</h2>
            <p>Bakers, venues, decorators and photographers reach customers right when they’re planning to celebrate. Pay only a small commission per order.</p>
            {site.businessUrl
              ? <a className="btn btn-primary" href={site.businessUrl}>Start selling</a>
              : <Link className="btn btn-primary" href="/contact#businesses">Start selling</Link>}
          </Reveal>
          <Reveal className="business-shot" from="right">
            <Image src={business} alt="The BornMate business dashboard, with example sales and orders" sizes="720px" />
          </Reveal>
        </section>

        <section className="section" id="questions">
          <Reveal><h2 className="section-title">Questions</h2></Reveal>
          <div className="faqs">
            {FAQS.map(([q, a], i) => <Reveal key={q} index={i % 2} className="faq"><h3>{q}</h3><p>{a}</p></Reveal>)}
          </div>
          <p className="more"><Link href="/help" className="link">See all questions</Link></p>
        </section>

        <section className="cta" id="download">
          <Reveal>
            <h2>Find out who shares your birthday</h2>
            <StoreButtons />
          </Reveal>
        </section>
      </div>
    </main>
  );
}
