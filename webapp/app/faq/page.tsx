import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { getSiteConfig } from "@/lib/site-config";
import { offeredPayments, paymentMethodsText } from "@/lib/payment-methods";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about Arvina Crystal orders, shipping and delivery times, payment methods, returns, crystal care and crystal meanings.",
  path: "/faq",
});

type Faq = { q: string; a: string; link?: { href: string; label: string } };

const GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "Orders & shipping",
    items: [
      {
        q: "Do you ship worldwide?",
        a: "Yes. We ship our crystals and jewellery worldwide. Delivery times and shipping costs depend on your region.",
        link: { href: "/shipping", label: "See shipping charges and delivery times" },
      },
      {
        q: "How long will my order take to arrive?",
        a: "As a guide: roughly 5–10 business days within India and 7–25 business days to the rest of the world, depending on the destination. Every parcel is tracked where the carrier supports it.",
      },
      {
        q: "How do I track my order?",
        a: "Use the Track Order page with your order number (it's in your confirmation email) and the email address you ordered with. We also email you when your order ships, including the tracking number when we have one.",
        link: { href: "/track-order", label: "Track an order" },
      },
      {
        q: "Will I have to pay customs or import duties?",
        a: "International orders may be subject to import duties or taxes charged by the destination country. These charges are the buyer's responsibility and are not included in our prices.",
      },
    ],
  },
  {
    title: "Payments",
    items: [
      {
        q: "Which payment methods do you accept?",
        a: "Depending on your location you can pay by UPI (including Google Pay), Visa or Mastercard, PayPal, bank transfer, or Cash on Delivery. The options available to you are shown at checkout.",
      },
      {
        q: "Is it safe to pay on your site?",
        a: "Yes. We never see or store your card details — card and UPI payments are handled on the payment provider's own secure checkout. Our pages are served over HTTPS and prices are always calculated on our server.",
      },
      {
        q: "How does bank transfer work?",
        a: "Choose bank transfer at checkout. We email you our bank details and your order number to use as the payment reference. Your order ships once the payment arrives.",
      },
      {
        q: "How do coupon codes work?",
        a: "Enter your code in the cart before checking out. Some codes have an expiry date, a limited number of uses, or a minimum order amount — the cart tells you if a code can't be applied and why.",
      },
    ],
  },
  {
    title: "Our crystals",
    items: [
      {
        q: "Are your crystals genuine?",
        a: "Yes. Every piece is made with genuine natural stone, never dyed glass or plastic. Because they are natural, colour, texture and markings vary slightly from piece to piece and from the photos. That is a sign of authenticity, not a defect.",
      },
      {
        q: "Which crystal should I choose?",
        a: "Start with what you'd like to focus on: calm (Amethyst), love (Rose Quartz), confidence (Tiger Eye), abundance (Citrine) or grounding (Black Obsidian). Our crystal guides explain what each stone is traditionally known for, and you're always welcome to ask us.",
        link: { href: "/guides", label: "Browse the crystal guides" },
      },
      {
        q: "What size bracelet will fit me?",
        a: "Our bead bracelets are strung on strong elastic cord and fit most wrists of roughly 15 to 20 cm. If you need a different size, contact us before ordering.",
      },
      {
        q: "How should I care for my crystals?",
        a: "Keep them out of long, direct sunlight, which can fade some stones, and remove jewellery before swimming, bathing or using cleaning products. Wipe with a soft dry cloth, and cleanse them now and then with moonlight, smoke or a Selenite plate. Each crystal guide has care tips for that stone.",
      },
      {
        q: "Do crystals have healing powers?",
        a: "We share the meanings crystals have traditionally been given, for interest and self-care. They are not medical claims and are not a substitute for professional advice or treatment.",
      },
    ],
  },
  {
    title: "Returns & privacy",
    items: [
      {
        q: "What is your return policy?",
        a: "You can return non-customised items within 7 days of delivery if they are unused and in their original packaging. Contact us within the 7 days to start a return; refunds are processed within 5–7 business days of us receiving the item. Return shipping is the buyer's responsibility unless the item arrived defective.",
        link: { href: "/returns", label: "Read the full returns policy" },
      },
      {
        q: "Do I need an account to order?",
        a: "No. You can check out as a guest, and your cart and wishlist are saved on your own device.",
      },
      {
        q: "How do you use my personal information?",
        a: "Only to fulfil your order and to reply to your messages. If you join our newsletter you can unsubscribe at any time from the link in any email.",
        link: { href: "/privacy", label: "Read the privacy policy" },
      },
    ],
  },
];

// Payment answers follow the methods switched on in Admin → Settings.
export const revalidate = 300;

function groupsFor(p: ReturnType<typeof offeredPayments>) {
  const methods = paymentMethodsText(p);
  return GROUPS.map((g) => ({
    ...g,
    items: g.items
      .filter((item) => p.bankTransfer || item.q !== "How does bank transfer work?")
      .map((item) =>
        item.q === "Which payment methods do you accept?"
          ? { ...item, a: methods ? `You can pay by ${methods}. The options available to you are shown at checkout.` : "Please contact us to place an order." }
          : item
      ),
  }));
}

export default async function FaqPage() {
  const groups = groupsFor(offeredPayments(await getSiteConfig()));
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) => g.items).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <Header />
      <main id="main-content">
        <div className="page-header container faq-header">
          <h1 className="page-title">Frequently Asked Questions</h1>
          <p className="page-subtitle">
            Can&apos;t find your answer? <Link href="/contact">Get in touch</Link> — we reply within 24–48 hours.
          </p>
        </div>

        <div className="container faq-layout">
          {groups.map((group) => (
            <section key={group.title} className="faq-group" aria-labelledby={`faq-${group.title}`}>
              <h2 id={`faq-${group.title}`} className="faq-group-title">{group.title}</h2>
              {group.items.map((item) => (
                <details key={item.q} className="faq-item">
                  <summary>{item.q}</summary>
                  <div className="faq-answer">
                    <p>{item.a}</p>
                    {item.link && (
                      <p>
                        <Link href={item.link.href}>{item.link.label} →</Link>
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
