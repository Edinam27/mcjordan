'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Minus, ChevronDown } from 'lucide-react';

type FaqItem = {
  question: string;
  answer: string;
  category: string;
};

const faqs: FaqItem[] = [
  // General & Buying
  {
    category: "Buying & Products",
    question: "Are your iPhones brand new or UK used?",
    answer: "We sell both! We have **Brand New Sealed** iPhones directly from Apple, and **Pristine UK Used** iPhones that are barely touched. Our UK used phones are Grade A+, meaning they have no scratches, 100% genuine parts, and typically 85-100% battery health. Each phone condition is clearly labeled on the product page."
  },
  {
    category: "Buying & Products",
    question: "Do the phones come with a warranty?",
    answer: "Yes! **Brand New** iPhones come with a 1-year Apple World Warranty. Our **Pristine UK Used** iPhones come with a 6-month limited warranty from Mc Jordan iShop, covering factory defects. Note that physical damage or water damage is not covered."
  },
  {
    category: "Buying & Products",
    question: "Is the battery health guaranteed?",
    answer: "For our Pristine UK Used iPhones, we guarantee a minimum battery health of **85%**. Many units actually come with 90-100%. Brand new phones naturally come with 100% battery health."
  },
  {
    category: "Buying & Products",
    question: "Are the phones network locked?",
    answer: "No. All our iPhones are **Factory Unlocked** (FU) or Chip Unlocked where specified. Factory Unlocked means you can use any SIM card (MTN, Vodafone/Telecel, AirtelTigo) immediately without any issues. Resetting the phone will NOT lock it."
  },

  // Installments
  {
    category: "Installment Plans",
    question: "How does the installment plan work?",
    answer: "It's simple: You pay an initial deposit of **40% or 60%** of the phone's price. You receive the phone **immediately** after this down payment. The remaining balance is spread over 3 months (12 weeks). You can choose to pay weekly or monthly."
  },
  {
    category: "Installment Plans",
    question: "What are the requirements for installments?",
    answer: "To qualify, you need: \n1. A valid Ghana Card\n2. A clear selfie for verification\n3. An active phone number\n4. (Optional) Proof of income/employment can speed up approval. \n\nThe application is done entirely online and takes less than 5 minutes."
  },
  {
    category: "Installment Plans",
    question: "Do you keep my iCloud password?",
    answer: "No, we do not need your iCloud password. However, for installment purchases, we install a remote security management profile on the device. This does **not** view your data or photos. It only allows us to lock the device remotely if payments are missed. Once payment is complete, this profile is removed permanently."
  },
  {
    category: "Installment Plans",
    question: "Can I swap my old iPhone (Top-up)?",
    answer: "Yes! We accept swaps (trade-ins) for iPhone X and above. Bring your device to our Circle office for evaluation. The value of your old phone can be used as your down payment for a new one."
  },

  // Payment & Delivery
  {
    category: "Payment & Delivery",
    question: "Do you accept Mobile Money?",
    answer: "Yes, we accept MTN Mobile Money, Vodafone Cash, and AirtelTigo Money. We also accept Visa and Mastercard payments via our secure Paystack checkout."
  },
  {
    category: "Payment & Delivery",
    question: "Do you deliver outside Accra?",
    answer: "Absolutely! We deliver nationwide via FedEx, OA Transport, or VIP Bus. \n- **Accra:** Same-day delivery via motorbike.\n- **Kumasi, Takoradi, Tamale:** Next-day delivery.\n- **Other Regions:** 24-48 hours."
  },
  {
    category: "Payment & Delivery",
    question: "Can I pay on delivery?",
    answer: "For full payments within Accra, yes, you can pay on delivery. For installment plans and deliveries outside Accra, the down payment or full payment must be made before dispatch."
  }
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = ["All", ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
      
      {/* Search and Filter Card */}
      <div className="bg-white rounded-2xl shadow-xl p-6 mb-12 border border-gray-100">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for questions (e.g., 'battery', 'delivery', 'swap')..."
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-gold focus:bg-white outline-none transition-all text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat 
                  ? 'bg-midnight text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQs List */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No matching questions found. Try a different search.</p>
          </div>
        ) : (
          filteredFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-gold/30 transition-colors"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-lg text-midnight pr-4">{faq.question}</span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-gold text-white' : 'bg-gray-100 text-gray-400'}`}>
                  {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed whitespace-pre-line border-t border-gray-50 mt-2">
                      <div className="pt-4" dangerouslySetInnerHTML={{ __html: faq.answer.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        )}
      </div>

      {/* Still have questions? */}
      <div className="mt-16 text-center bg-blue-50 rounded-2xl p-8 border border-blue-100">
        <h3 className="text-xl font-bold text-midnight mb-2">Still have questions?</h3>
        <p className="text-gray-600 mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
        <div className="flex gap-4 justify-center">
            <a href="https://wa.me/233551234567" target="_blank" className="px-6 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors flex items-center gap-2">
                WhatsApp Us
            </a>
            <a href="/contact" className="px-6 py-3 bg-white text-midnight border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                Contact Support
            </a>
        </div>
      </div>
    </div>
  );
}
