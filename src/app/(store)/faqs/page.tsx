import type { Metadata } from "next";
import FaqSection from "@/components/features/faq-section";

export const metadata: Metadata = {
  title: "FAQs - iPhones, Installments & Delivery | Mc Jordan iShop Ghana",
  description: "Find answers to all your questions about buying iPhones in Ghana, our installment plans (pay small small), warranty, delivery to Kumasi/Tamale, and more.",
  keywords: ["iPhone Ghana", "iPhone installments Ghana", "Mc Jordan iShop FAQ", "buy iPhone Accra", "iPhone swap Ghana", "Apple warranty Ghana"],
  openGraph: {
    title: "Frequently Asked Questions | Mc Jordan iShop",
    description: "Everything you need to know about buying authentic iPhones in Ghana.",
    type: "website",
  }
};

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Are your iPhones brand new or UK used?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We sell both! We have Brand New Sealed iPhones directly from Apple, and Pristine UK Used iPhones that are Grade A+ with no scratches and 85-100% battery health."
        }
      },
      {
        "@type": "Question",
        "name": "How does the installment plan work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You pay an initial deposit of 40% or 60% of the phone's price. You receive the phone immediately. The remaining balance is spread over 3 months (12 weeks)."
        }
      },
      {
        "@type": "Question",
        "name": "Do you deliver outside Accra?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we deliver nationwide via FedEx, OA Transport, or VIP Bus. Next-day delivery for Kumasi, Takoradi, and Tamale."
        }
      },
      {
        "@type": "Question",
        "name": "Can I swap my old iPhone?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we accept trade-ins for iPhone X and above. The value of your old phone can be used as a down payment for a new one."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Section */}
      <div className="bg-midnight text-white pt-20 pb-32 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
             </svg>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            How can we <span className="text-gold">help you?</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to know about getting your dream iPhone in Ghana. 
            Transparent answers, no hidden details.
          </p>
        </div>
      </div>

      <FaqSection />
    </main>
  );
}
