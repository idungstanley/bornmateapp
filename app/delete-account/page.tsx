import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Email } from "@/components/Doc";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = { title: "Delete your account", description: "How to delete your BornMate account and data, in the app or by email, and what is removed or kept." };

export default function DeleteAccount() {
  return (
    <Doc title="Delete your BornMate account" lead={<>You can delete your account in the app, or ask us to do it by email. BornMate is made by {site.company}.</>}>
      <h2>Before you delete</h2>
      <ul>
        <li><strong>Withdraw your gift balance.</strong> Anything left is lost</li>
        <li><strong>Cancel Premium</strong> in your App Store or Google Play subscriptions. Deleting your account doesn’t stop Apple or Google charging you</li>
      </ul>
      <h2>In the app</h2>
      <ol>
        <li>Open the Me tab and go to Settings</li>
        <li>Choose Delete account</li>
        <li>Type DELETE and confirm</li>
      </ol>
      <h2>By email</h2>
      <p>If you can’t sign in or no longer have the app, email <Email /> with the phone number or email on your account. We’ll check it’s you before deleting anything.</p>
      <p><a className="btn btn-primary" href={mailto("Delete my account", "Please delete my BornMate account.\n\nPhone number or email on my account:\nMy name on BornMate:\n")}>Email a deletion request</a></p>
      <h2>What is deleted</h2>
      <p>Your account is deleted within 30 days. Signing in again during that time cancels the deletion. We remove:</p>
      <ul>
        <li>your profile, photos, birthday, interests and location</li>
        <li>your chats and wishes</li>
        <li>your connections and group memberships</li>
      </ul>
      <h2>What we keep</h2>
      <ul>
        <li>Payment, payout and order records, for six years, because accounting law requires it</li>
        <li>Records of serious safety reports and bans, to protect other people</li>
      </ul>
      <p>The <Link href="/privacy">privacy policy</Link> explains this in full. You can also ask us to delete some of your data without closing your account.</p>
    </Doc>
  );
}
