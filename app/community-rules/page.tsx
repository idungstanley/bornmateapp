import type { Metadata } from "next";
import Link from "next/link";
import { Doc, Email } from "@/components/Doc";

export const metadata: Metadata = { title: "Community rules", description: "How to behave on BornMate, what isn’t allowed, and what happens when someone breaks the rules." };

export default function CommunityRules() {
  return (
    <Doc title="Community rules" legal lead="BornMate should feel like a good birthday party. These rules apply to profiles, chats, calls, groups, gifts and the marketplace.">
      <h2>Be yourself</h2>
      <ul>
        <li>Use your real name, your own photos and your true birthday</li>
        <li>Don’t pretend to be another person or business</li>
        <li>You must be 18 or over. No exceptions</li>
      </ul>
      <h2>Be kind</h2>
      <ul>
        <li>If someone doesn’t reply or asks you to stop, stop</li>
        <li>Keep private messages, calls and photos private. Don’t record or share them without permission</li>
        <li>Follow a group’s own rules and respect its admins</li>
      </ul>
      <h2>What isn’t allowed</h2>
      <ul>
        <li><strong>Harassment and threats,</strong> including stalking, bullying and sharing someone’s private information</li>
        <li><strong>Hate</strong> against people because of their race, ethnicity, religion, sex, gender, sexuality, disability or nationality</li>
        <li><strong>Sexual content,</strong> including nudity, sexual photos, unwanted sexual messages and paid sexual services</li>
        <li><strong>Any sexual content or contact involving a child.</strong> See our <Link href="/child-safety">child safety standards</Link></li>
        <li><strong>Violence,</strong> including graphic images, praise for violent acts and terrorism</li>
        <li><strong>Encouraging suicide, self-harm or eating disorders</strong></li>
        <li><strong>Scams,</strong> including asking mates for money, fake investments and stolen payment details</li>
        <li><strong>Spam,</strong> including mass messages, fake accounts and selling in groups without permission</li>
        <li><strong>Illegal goods and services,</strong> including drugs and weapons</li>
        <li><strong>Content that isn’t yours</strong> to share</li>
      </ul>
      <h2>How to report something</h2>
      <ol>
        <li>Open the person’s profile and tap the three dots. In a group, press and hold the message</li>
        <li>Choose Report and pick a reason</li>
        <li>Choose whether to block them too. We don’t tell them who reported them</li>
      </ol>
      <p>You can also email <Email />. If someone is in immediate danger, call your local emergency number first.</p>
      <h2>What we do</h2>
      <p>We aim to review reports within 24 hours. Depending on how serious it is and what has happened before, we may remove the content, send a warning, suspend the account or ban it permanently. Threats, scams and anything involving children can lead to a ban the first time, and we may report it to the authorities.</p>
      <h2>If you think we got it wrong</h2>
      <p>Email <Email /> with the phone number or email on your account and what happened. Someone will look at it again.</p>
    </Doc>
  );
}
