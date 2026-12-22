import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, Doc, Email } from "@/components/Doc";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", description: "What BornMate collects, why we collect it, who we share it with, how long we keep it and how to control it." };

const COLLECT = [
  ["Account", "Phone number, or the name and email that Apple or Google share when you sign in with them", "You"],
  ["Profile", "Name, photos, date of birth, country, city, interests and anything you write in your bio", "You"],
  ["Location", "If you tap “Use my current location”, we use it once to fill in your city. You can type your city instead", "You or your phone"],
  ["Messages and groups", "Messages, photos, wishes, group posts, and who you connect with", "You and people you talk to"],
  ["Calls", "Who called whom, when, for how long and call quality. We don’t record or store the sound or video", "Your use of the app"],
  ["Purchases", "What you bought, when, the amount and a receipt number. We never see your full card number", "Apple, Google or Paystack"],
  ["Gift withdrawals", "Bank name, account number and account name", "You and Paystack"],
  ["Marketplace orders", "What you ordered, the date, delivery details and your reviews", "You"],
  ["Reports and support", "Reports you make or that are made about you, and what you send to support", "You and other people"],
  ["Device and usage", "Device model, system version, app version, IP address, crash reports, notification token and actions in the app", "Your phone"],
  ["Business accounts", "Business details, registration number, the owner’s identity document and a payout account", "The business"],
];

const USES = [
  ["Create your account, find your birthday matches, and deliver messages, calls, groups and gifts", "To provide the service you asked for (contract)"],
  ["Take payments, pay out gift balances and handle orders", "Contract, and legal duties on financial records"],
  ["Check people are 18 or over, review reports, detect scams and remove harmful content", "Our legitimate interest in keeping people safe, and legal duties"],
  ["Fix faults and understand which features are used", "Our legitimate interest in running a working app"],
  ["Choose which business promotions to show, using your birthday month, age range and city", "Our legitimate interest in funding the free app. Premium has no ads"],
  ["Send notifications and use your phone’s location, camera, microphone and photos", "Your permission, which you can withdraw in your phone’s settings"],
];

const SHARE = [
  ["Google (Firebase)", "Signing you in and delivering notifications"],
  ["Apple and Google app stores", "In-app purchases and subscriptions"],
  ["RevenueCat", "Confirming in-app purchases and subscription status"],
  ["Paystack", "Marketplace payments, bank account checks and withdrawals"],
  ["LiveKit", "Connecting voice and video calls"],
  ["Hosting and message providers", "Storing our data and sending sign-in codes by SMS or WhatsApp"],
];

export default function Privacy() {
  return (
    <Doc title="Privacy policy" legal lead="What we collect, why, who we share it with, and the choices you have.">
      <div className="doc-note">
        <p><strong>In short:</strong> we use your birthday, profile and city to match you with people born on your day. We don’t sell your personal data. We don’t record calls. You can delete your account in the app at any time.</p>
      </div>

      <h2>Who we are</h2>
      <p>{site.company} (“Birthly”, “we”) runs the BornMate app and this website, and decides how your personal data is used. For any privacy question or request, email <Email />.</p>

      <h2>What we collect</h2>
      <div className="table"><table>
        <thead><tr><th>Type</th><th>What it includes</th><th>Where it comes from</th></tr></thead>
        <tbody>{COLLECT.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table></div>
      <p>If you enter a date of birth under 18, we don’t let you join and we don’t keep that date.</p>

      <h2>How we use it</h2>
      <div className="table"><table>
        <thead><tr><th>Why we use your data</th><th>Our legal reason</th></tr></thead>
        <tbody>{USES.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
      </table></div>
      <p>We use automated tools to flag photos and messages that may break our rules. A person reviews flagged content before we suspend or ban an account because of it.</p>

      <h2>What other people can see</h2>
      <p>Other members can see your name, photos, birthday, age, city, country, interests, bio and whether you have Premium. They can also see when you’re online, unless you turn that off. Only the people in a chat or group can see its messages.</p>
      <p>Our moderators don’t read private chats as a matter of routine. They see messages when someone reports them, or when they’re needed to investigate a safety or legal problem.</p>

      <h2>Who we share it with</h2>
      <p>These companies process data for us, and only for the job described:</p>
      <div className="table"><table>
        <thead><tr><th>Who</th><th>What for</th></tr></thead>
        <tbody>{SHARE.map(([a, b]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td></tr>)}</tbody>
      </table></div>
      <p>We also share data with:</p>
      <ul>
        <li>a business you order from, so it can prepare and deliver your order</li>
        <li>the police, a court or a regulator, when the law requires it or someone’s safety is at risk</li>
        <li>a new owner, if BornMate is sold or merged. We’d tell you first</li>
      </ul>
      <p>We don’t sell your personal data, and we don’t give businesses who advertise on BornMate your name, contact details or profile.</p>

      <h2>Where it is stored</h2>
      <p>Some of these companies store data outside your country, including in the United States and Europe. When we move data abroad, we use the safeguards that data protection law requires, such as approved contract terms.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li><strong>Your account, profile, photos and messages:</strong> until you delete them or your account. After you ask for deletion, they are removed within 30 days</li>
        <li><strong>Payment, payout and order records:</strong> six years, as accounting law requires</li>
        <li><strong>Reports and bans:</strong> as long as needed to keep banned people out and protect others</li>
        <li><strong>Backups:</strong> deleted data can stay in encrypted backups for a short time before it is overwritten</li>
      </ul>

      <h2>Your choices and rights</h2>
      <p>In the app you can edit your profile, hide from Discover, hide when you’re online, choose who can call you, turn off notifications and <Link href="/delete-account">delete your account</Link>.</p>
      <p>Depending on where you live, you can also ask us to:</p>
      <ul>
        <li>give you a copy of your data, or send it to another service</li>
        <li>correct something that’s wrong</li>
        <li>delete your data, or stop or limit how we use it</li>
        <li>stop using your data for promotions</li>
        <li>have a person look again at an automated decision</li>
      </ul>
      <p>Email <Email /> from the address on your account, or include your phone number. We reply within 30 days and may need to check it’s you. You can also complain to your data protection authority. In Nigeria that is the Nigeria Data Protection Commission.</p>

      <h2>Security</h2>
      <p>Data is encrypted while it travels between your phone and our servers. Staff can only reach what their role needs, and their actions are logged. No system is perfectly secure. If a breach puts you at risk, we’ll tell you and the regulator.</p>

      <h2>Children</h2>
      <p>BornMate is only for people aged 18 and over. If you think someone under 18 is using it, report them in the app or email <Email />, and we’ll remove the account. See our <Link href="/child-safety">child safety standards</Link>.</p>

      <h2>This website</h2>
      <p>This website has no advertising or tracking cookies. The <Link href="/cookies">cookies page</Link> has the details.</p>

      <h2>Changes</h2>
      <p>If we change this policy in a way that matters, we’ll tell you in the app before it takes effect. The date at the top shows the latest version.</p>

      <h2>Contact</h2>
      <CompanyDetails />
    </Doc>
  );
}
