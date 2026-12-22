import type { Metadata } from "next";
import { Doc, Email } from "@/components/Doc";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = { title: "Child safety standards", description: "BornMate’s standards against child sexual abuse and exploitation, and how to report a concern." };

export default function ChildSafety() {
  return (
    <Doc title="Child safety standards" legal lead="BornMate is only for adults, and we have zero tolerance for child sexual abuse and exploitation.">
      <h2>What is banned</h2>
      <ul>
        <li>Any image, video, text or link that sexualises a child, including computer-generated material</li>
        <li>Grooming, or trying to contact a child for sexual reasons</li>
        <li>Threatening a child, or anyone, with sexual images</li>
        <li>Trafficking, or offering or asking for sexual access to a child</li>
        <li>Accounts belonging to anyone under 18</li>
      </ul>
      <h2>How we keep children off BornMate</h2>
      <ul>
        <li>Everyone must give a date of birth at sign-up, and anyone under 18 is turned away</li>
        <li>A date of birth can’t be changed in the app afterwards</li>
        <li>“Under 18” is a reason you can choose when reporting a profile</li>
        <li>We remove accounts that we find belong to someone under 18</li>
      </ul>
      <h2>Report a concern</h2>
      <p>In the app, open the profile, tap the three dots and choose Report. You don’t need an account to email us at <Email />. Don’t send or save copies of abusive images. Tell us where you saw them.</p>
      <p><a className="btn btn-primary" href={mailto("Child safety report")}>Email a child safety report</a></p>
      <p>If a child is in danger now, call your local emergency number.</p>
      <h2>What we do</h2>
      <p>These reports are reviewed first. When we confirm child sexual abuse material or exploitation, we remove it, ban the account, keep the evidence the law asks for, and report it to the authorities, such as the police and the National Center for Missing &amp; Exploited Children.</p>
      <h2>Contact for authorities</h2>
      <p>{site.company} is responsible for these standards. Law enforcement and child safety organisations can reach us at <Email /> with “Child safety” in the subject.</p>
    </Doc>
  );
}
