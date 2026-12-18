import toast from "react-hot-toast";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { MdContentCopy } from "react-icons/md";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "../constants/contactLinks";

type ContactLink = {
  label: string;
  displayedValue: string;
  href: string;
  Icon: IconType;
  isExternal: boolean;
  textToCopy?: string;
};

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Email copié !");
  } catch {
    toast.error("Impossible de copier l'adresse");
  }
}

const CONTACT_LINKS: ContactLink[] = [
  {
    label: "LinkedIn",
    displayedValue: "Pauline Havez",
    href: LINKEDIN_URL,
    Icon: FaLinkedin,
    isExternal: true,
  },
  {
    label: "Email",
    displayedValue: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    Icon: IoMdMail,
    isExternal: false,
    textToCopy: CONTACT_EMAIL,
  },
  {
    label: "GitHub",
    displayedValue: "PaulineHavez",
    href: GITHUB_URL,
    Icon: FaGithub,
    isExternal: true,
  },
];

export default function Contact() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-heading">Contact</h1>
      <p className="text-body leading-relaxed">
        Vous pouvez me retrouver ou me contacter via les liens ci-dessous.
      </p>
      <ul className="space-y-4">
        {CONTACT_LINKS.map(
          ({ label, displayedValue, href, Icon, isExternal, textToCopy }) => (
            <li key={label} className="flex items-center gap-3">
              <a
                href={href}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex flex-1 items-center gap-4 p-4 bg-white border border-mist-50 rounded-3xl shadow-sm hover:shadow-md hover:text-[#7d02a0] transition"
              >
                <Icon size={28} aria-hidden="true" className="text-[#7d02a0]" />
                <span className="flex flex-col">
                  <span className="font-semibold text-heading">{label}</span>
                  <span className="text-sm text-body">{displayedValue}</span>
                </span>
              </a>
              {textToCopy && (
                <button
                  type="button"
                  onClick={() => copyToClipboard(textToCopy)}
                  aria-label={`Copier l'adresse ${textToCopy}`}
                  title="Copier l'adresse"
                  className="flex items-center gap-2 p-4 bg-white border border-mist-50 rounded-3xl shadow-sm text-[#7d02a0] hover:shadow-md transition cursor-pointer"
                >
                  <MdContentCopy size={22} aria-hidden="true" />
                  <span className="text-sm font-medium">Copier</span>
                </button>
              )}
            </li>
          ),
        )}
      </ul>
    </article>
  );
}
