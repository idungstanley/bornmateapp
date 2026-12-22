import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Doc, Email } from "@/components/Doc";
import { mailto } from "@/lib/site";

export const metadata: Metadata = { title: "Help centre", description: "Answers about your BornMate account, gifts, calls, safety, Premium and groups, and how to reach support." };

const TOPICS: { id: string; title: string; faqs: [string, ReactNode][] }[] = [
  { id: "account", title: "Account and profile", faqs: [
    ["Who can join BornMate?", "Anyone aged 18 or over. You sign up with your phone number, Apple or Google, then add your name, a photo and your date of birth."],
    ["I didn’t get my code", "Check the number and country code, wait for the timer to finish, then tap Resend code. You can also ask for the code on WhatsApp."],
    ["Can I change my date of birth?", <>No. Your birthday decides your matches, so it’s locked after sign-up. If it’s wrong, email <Email /> and we’ll help you correct it.</>],
    ["How do I delete my account?", <>In the app, go to Settings, then Delete account. The <Link href="/delete-account">account deletion page</Link> explains what is removed and how to ask us if you can’t sign in.</>],
  ] },
  { id: "gifts", title: "Gifts and withdrawals", faqs: [
    ["How do I send a gift?", "Open a chat with a connected mate, tap the gift icon and pick one. You pay through the App Store or Google Play and the gift appears in the chat."],
    ["What does BornMate keep?", "20% of the value of each gift you receive. The rest goes to your gift balance."],
    ["How do I withdraw my gift balance?", "Go to your gift wallet and tap Withdraw. The minimum is $10. Withdrawals are paid to a Nigerian bank account, usually within 24 hours."],
    ["Can I get a refund for a gift?", "Purchases made through the App Store or Google Play are refunded by Apple or Google under their own rules. Ask them first, using the receipt they emailed you."],
  ] },
  { id: "calls", title: "Calls", faqs: [
    ["Who can call me?", "Connected mates, unless you change it. In Settings, open Privacy and calls to limit calls to Premium mates or turn them off."],
    ["My video keeps freezing", "Turn on Low-data mode in Privacy and calls. It lowers video quality instead of dropping the call."],
    ["Are calls recorded?", "No. We don’t record or store your voice and video calls."],
  ] },
  { id: "safety", title: "Safety and reporting", faqs: [
    ["How do I report or block someone?", "Open their profile, tap the three dots and choose Report. You can block them in the same step. In a group, press and hold a message to report just that message."],
    ["What happens after I report someone?", <>Our moderators look at the report and decide what to do, from a warning to a permanent ban. See the <Link href="/community-rules">community rules</Link>.</>],
    ["Someone asked me for money", "Don’t send it. Report the profile so we can act before they ask someone else."],
  ] },
  { id: "premium", title: "Premium", faqs: [
    ["What do I get with Premium?", "Unlimited matches, country and city filters, who visited your profile, Premium-only groups and no ads."],
    ["How do I cancel?", "On iPhone, open Settings, tap your name, then Subscriptions. On Android, open Google Play, then Payments and subscriptions. You keep Premium until the end of the period you’ve paid for."],
    ["I paid but Premium isn’t showing", "Make sure you’re signed in to the same Apple or Google account you paid with, then reopen the app. If it still isn’t there, email us with your receipt."],
  ] },
  { id: "groups", title: "Groups", faqs: [
    ["Who can create a group?", "Anyone. Groups can be open to everyone, or need the admin’s approval to join."],
    ["How do I leave a group?", "Open the group’s page and tap Leave group."],
  ] },
];

export default function Help() {
  return (
    <Doc title="How can we help?" lead={<>Find an answer below, or email <Email />.</>}>
      {TOPICS.map((t) => (
        <section key={t.id} aria-labelledby={t.id}>
          <h2 id={t.id}>{t.title}</h2>
          {t.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      ))}
      <h2>Still stuck?</h2>
      <p>Tell us what happened, the phone you use and the number or email on your account. Never send us your password or a sign-in code.</p>
      <p><a className="btn btn-primary" href={mailto("Help with BornMate", "What happened:\n\nMy phone model:\nNumber or email on my account:\n")}>Email support</a></p>
    </Doc>
  );
}
