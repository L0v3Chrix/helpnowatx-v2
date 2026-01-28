"use client";

import { useState } from "react";
import { Share2, Copy, Check, MessageCircle, Mail, Facebook, Twitter } from "lucide-react";

const shareText = "Help Now ATX connects people in need to verified resources in Austin, TX. Food, shelter, healthcare, recovery support, and more. Check it out: https://helpnowatx.org";

export default function SharePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("https://helpnowatx.org");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = "https://helpnowatx.org";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareLinks = [
    {
      name: "Text/SMS",
      icon: MessageCircle,
      color: "bg-emerald-600 hover:bg-emerald-700",
      href: `sms:?body=${encodeURIComponent(shareText)}`,
    },
    {
      name: "Email",
      icon: Mail,
      color: "bg-sky-600 hover:bg-sky-700",
      href: `mailto:?subject=${encodeURIComponent("Check out Help Now ATX")}&body=${encodeURIComponent(shareText)}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      color: "bg-blue-600 hover:bg-blue-700",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://helpnowatx.org")}`,
    },
    {
      name: "Twitter/X",
      icon: Twitter,
      color: "bg-gray-700 hover:bg-gray-600",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
    },
  ];

  return (
    <div className="min-h-screen bg-hf py-12 sm:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--hf-plum)]/30 mb-6">
            <Share2 className="w-8 h-8 text-[var(--hf-plum-light)]" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl text-cream mb-4">
            Share Help Now ATX
          </h1>
          <p className="text-lg text-[var(--hf-text-secondary)]">
            Help someone find the resources they need by sharing this site.
          </p>
        </div>

        {/* Copy Link */}
        <div className="glass rounded-2xl p-6 mb-8">
          <label className="block text-sm text-[var(--hf-text-muted)] mb-2">
            Website Link
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value="https://helpnowatx.org"
              readOnly
              className="flex-1 px-4 py-3 rounded-xl bg-[var(--hf-bg-surface)] border border-[var(--hf-glass-border)] text-cream"
            />
            <button
              onClick={handleCopy}
              className={`px-4 py-3 rounded-xl font-medium transition-all ${
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-[var(--hf-accent)] text-white hover:bg-[var(--hf-accent-hover)]"
              }`}
            >
              {copied ? (
                <Check className="w-5 h-5" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Share Buttons */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h3 className="font-semibold text-cream mb-4">Share via</h3>
          <div className="grid grid-cols-2 gap-3">
            {shareLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white font-medium transition-colors ${link.color}`}
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Sample Message */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold text-cream mb-3">Sample Message</h3>
          <p className="text-[var(--hf-text-secondary)] text-sm p-4 bg-[var(--hf-bg-surface)] rounded-xl">
            &ldquo;{shareText}&rdquo;
          </p>
          <button
            onClick={() => {
              navigator.clipboard.writeText(shareText);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="mt-3 text-sm text-[var(--hf-accent)] hover:text-[var(--hf-accent-hover)] transition-colors"
          >
            Copy message
          </button>
        </div>
      </div>
    </div>
  );
}
