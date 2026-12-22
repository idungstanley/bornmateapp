import type { Metadata } from "next";
import Link from "next/link";
import { CompanyDetails, Doc, Email } from "@/components/Doc";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of service", description: "The agreement between you and Birthly Technologies Limited when you use BornMate." };

export default function Terms() {
  return (
    <Doc title="Terms of service" legal lead={<>These terms are the agreement between you and {site.company} (“Birthly”, “we”) when you use the BornMate app or this website.</>}>
      <div className="doc-note">
        <p><strong>In short:</strong> you must be 18 or over, be yourself, and treat people well. We don’t tolerate abuse or objectionable content. Subscriptions renew until you cancel them.</p>
      </div>

      <h2>1. Who can use BornMate</h2>
      <p>You must be at least 18 and legally able to agree to these terms. You can’t use BornMate if we’ve banned you, or if the law where you live doesn’t allow it. By creating an account you agree to these terms, the <Link href="/community-rules">community rules</Link> and the <Link href="/privacy">privacy policy</Link>.</p>

      <h2>2. Your account</h2>
      <ul>
        <li>Give your real name, a photo of yourself and your true date of birth. Your date of birth is locked after sign-up</li>
        <li>Keep one account, and don’t let anyone else use it</li>
        <li>Never share a sign-in code. Tell us straight away if you think someone has got into your account</li>
      </ul>

      <h2>3. How you must behave</h2>
      <p>We have no tolerance for objectionable content or abusive users. You must not use BornMate to harass, threaten, scam, impersonate, exploit or harm anyone, to share illegal or sexually explicit content, to send spam, or to interfere with how the app works. The <Link href="/community-rules">community rules</Link> give the full list.</p>
      <p>You can report or block people in the app. We aim to review reports within 24 hours. We can remove content and warn, suspend or ban people who break the rules.</p>

      <h2>4. Your content</h2>
      <p>You own what you post. You give us permission to store, show, resize and deliver it so that BornMate can work. That permission ends when you delete the content or your account, except for copies other people have received and copies we must keep by law. Only post things you have the right to share.</p>

      <h2>5. Meeting people</h2>
      <p>We don’t run background checks on members and we can’t promise that everyone is who they say they are. Take care: don’t send money to people you’ve met here, meet in public places, and tell someone you trust where you’re going.</p>

      <h2>6. Premium and Boosts</h2>
      <ul>
        <li>Premium is a subscription for 1, 3 or 12 months. The price is shown before you pay</li>
        <li>Payment is charged to your Apple or Google account when you confirm</li>
        <li>It renews automatically for the same length and at the current price unless you cancel at least 24 hours before the period ends</li>
        <li>Manage or cancel it in your App Store or Google Play subscriptions. Deleting the app or your account doesn’t cancel it</li>
        <li>When you cancel, you keep Premium until the end of the period you’ve paid for</li>
        <li>Boosts are one-off purchases that show your profile to more people for a limited time</li>
      </ul>
      <p>Apple and Google handle refunds for purchases made through their stores, under their own rules.</p>

      <h2>7. Gifts and your gift balance</h2>
      <ul>
        <li>Gifts are digital items you buy in the app and send to a connected mate. Once sent, a gift can’t be taken back</li>
        <li>When you receive a gift, we keep 20% of its value and add the rest to your gift balance</li>
        <li>You can withdraw $10 or more where withdrawals are available. The bank account must be in your own name</li>
        <li>Your gift balance isn’t a bank account, earns no interest and can’t be passed to another member</li>
        <li>We can hold or cancel a withdrawal while we check for fraud, a refunded purchase or a broken rule</li>
        <li>Withdraw your balance before deleting your account. A balance left behind is lost</li>
      </ul>

      <h2>8. Celebrate marketplace</h2>
      <p>Cakes, venues, decor and other real-world items are sold by independent businesses, not by us. Your order is a contract with the business. Payments are taken through Paystack. If something goes wrong, contact the business first, then email us and we’ll help sort it out. Nothing here limits the rights that consumer law gives you.</p>

      <h2>9. Businesses and promotions</h2>
      <p>Businesses must give true information, pass our checks, deliver what they sell and follow the law. We keep a commission on each order, shown before a business starts selling. Promoted listings are labelled as sponsored.</p>

      <h2>10. The app</h2>
      <p>We give you a personal licence to use BornMate that you can’t transfer or resell. The app, name, logo and design belong to us. We may change or stop features, and we’ll give reasonable notice when a change affects something you’ve paid for. BornMate isn’t for emergency calls.</p>

      <h2>11. Ending your account</h2>
      <p>You can <Link href="/delete-account">delete your account</Link> at any time. We can suspend or close accounts that break these terms. If you think we’ve got it wrong, email <Email /> to appeal.</p>

      <h2>12. Our responsibility to you</h2>
      <p>We provide BornMate with reasonable care, but we can’t promise that it will always be available or free of faults. As far as the law allows, we aren’t responsible for what other members or businesses do, or for losses we couldn’t reasonably have foreseen. Our total responsibility to you is limited to what you paid us in the 12 months before the problem.</p>
      <p>Nothing in these terms limits responsibility for death or injury caused by negligence, for fraud, or for anything else the law says can’t be limited.</p>

      <h2>13. If you downloaded from Apple’s App Store</h2>
      <ul>
        <li>This agreement is between you and us, not Apple. We, not Apple, are responsible for the app and its content</li>
        <li>Your licence covers Apple devices you own or control, as the App Store’s Usage Rules allow</li>
        <li>Apple has no duty to provide support or maintenance. If the app fails to meet a warranty, you can tell Apple and it may refund the purchase price. Apple has no other warranty duty</li>
        <li>We, not Apple, deal with claims about the app, including product liability, legal compliance, consumer protection, privacy and intellectual property</li>
        <li>You confirm that you aren’t in a country under a US government embargo or on a US list of prohibited parties</li>
        <li>Apple and its subsidiaries are third-party beneficiaries of these terms and can enforce them against you</li>
      </ul>

      <h2>14. Law and disputes</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria, and disputes go to the Nigerian courts. If you live somewhere whose consumer law gives you the right to use your local law or courts, you keep that right. Please email us first, as most problems can be settled quickly.</p>

      <h2>15. Changes to these terms</h2>
      <p>If we make an important change, we’ll tell you in the app before it takes effect. If you don’t agree, you can delete your account. Using BornMate after the change means you accept it.</p>

      <h2>Contact</h2>
      <CompanyDetails />
    </Doc>
  );
}
