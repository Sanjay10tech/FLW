import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy | QUB AI",
  description: "Cookie categories and consent choices for the QUB AI website.",
};

export default function CookiePolicyPage() {
  return <LegalPage title="Cookie Policy" updated="December 12, 2026" intro="This page explains the cookie categories offered on the QUB AI website and how you can manage your choices." sections={[
    { title: "How choices work", paragraphs: ["On your first visit, you can accept all optional categories, deny optional categories, or choose individual categories. Your selection is saved in this browser so the banner does not appear again after a choice is made. Clearing this site's saved data removes that choice and shows the banner again.", "Strictly Necessary cookies are always enabled because they support core site functions and storing your consent choice. Optional categories remain off unless you enable them."] },
    { title: "Cookie categories", paragraphs: ["Analytics cookies can help understand website usage. Marketing cookies can support marketing and campaign measurement. Functional cookies can remember optional settings and preferences. You can enable or disable each optional category through Cookie Preferences."] },
    { title: "Manage your preferences", paragraphs: ["Use the Cookie Preferences link in the website footer at any time to review and save your choices. A saved choice can also be changed by reopening that panel. The site currently does not configure optional analytics, marketing, or functional tracking scripts."] },
  ]} />;
}
