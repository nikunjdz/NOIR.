import { Check, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { useLocalizedPrice } from '../hooks/useLocalizedPrice';
import { TornPriceTag } from './TornPriceTag';

interface OfferProcessFaqSectionProps {
  onDiscussClick: () => void;
}

const INCLUDED_ITEMS = [
  'A short workflow review and written scope.',
  'One agreed automation with field mapping and approved message templates.',
  'Test runs, a defined failure-alert route and a way for your team to take over.',
  'A handover recording and simple operating notes.',
  'Seven calendar days of fixes for defects against the agreed scope after handover.',
];

const PROCESS_STEPS = [
  {
    step: '1. Show me the repetitive task',
    body: 'Explain what starts the task, which tools are involved and what your team does manually today. Use sample data, not confidential customer records.',
  },
  {
    step: '2. Agree the smallest useful setup',
    body: 'I check feasibility, then send the workflow scope, fixed fee, expected software costs and test cases. You decide whether to proceed.',
  },
  {
    step: '3. Build, test and hand over',
    body: 'I build the agreed workflow, test it with you and explain how your team can use it, spot failures and take over when needed.',
  },
];

const FAQS = [
  {
    q: 'Do you only work with one industry?',
    a: 'No. Noir is a general AI automation agency. We start with the workflow and assess whether it can be improved safely and usefully for your business.',
  },
  {
    q: 'Do I need to replace my existing software?',
    a: 'Not necessarily. I first check whether your current tools provide suitable integrations and access. If a new tool is needed, we discuss its cost before proceeding.',
  },
  {
    q: 'Does every automation need AI?',
    a: 'No. Straightforward rules are often enough. AI is useful for tasks such as drafting, summarising and working with unstructured text, but important outputs may still need human review.',
  },
  {
    q: 'Are the demos client case studies?',
    a: 'No. They are self-built demonstrations and experiments. They show the approach, not verified customer results.',
  },
  {
    q: 'What if my workflow does not fit the starter setup?',
    a: 'I will explain why and propose a separate scope if there is a sensible fit. You do not need to buy the starter setup first.',
  },
  {
    q: 'What happens after handover?',
    a: 'The starter setup includes seven calendar days of fixes for defects against the agreed scope. Ongoing monitoring, maintenance and new features are separate and agreed in writing.',
  },
  {
    q: 'Can I send you real customer data to get started?',
    a: 'Please use sample or fictional data for the first discussion. Before any live access, we need to agree the data involved, permissions, service providers and appropriate handling.',
  },
];

export function OfferProcessFaqSection({ onDiscussClick }: OfferProcessFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { formattedPrice } = useLocalizedPrice();

  return (
    <section className="w-full bg-white px-4 sm:px-8 min-[1100px]:px-14 pt-20 sm:pt-28">
      {/* 1. First Offer */}
      <div id="offer-section" className="pt-14 sm:pt-20 border-t border-[#e6e7ea]">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12">
          {/* Left: Offer Header & Core Scope */}
          <div className="w-full min-w-0 lg:w-[49%] flex flex-col justify-between">
            <div>
              <div className="font-sans-tight text-[12px] uppercase tracking-[0.14em] text-[#2b8bf2] font-medium mb-2">
                A practical first step
              </div>
              <h2
                className="font-serif-editorial text-[#14161c] m-0 flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 gap-y-2 max-w-full"
                style={{
                  fontSize: 'clamp(25px, 2.5vw, 42px)',
                  lineHeight: 1.12,
                  letterSpacing: '-0.03em',
                }}
              >
                <span className="sm:whitespace-nowrap">One workflow setup —</span>
                <TornPriceTag price={formattedPrice} size="lg" />
              </h2>
              <p className="mt-5 font-sans-tight text-[17px] text-[#14161c] leading-[1.45] m-0">
                For a business with a repetitive enquiry or admin task and a clear place
                the information needs to go.
              </p>
              <p className="mt-4 font-sans-tight text-[15.5px] text-[#7b7f8a] leading-[1.55] m-0">
                We agree one workflow before building: one trigger, up to two connected
                tools and one destination. A typical example is a website enquiry that is
                recorded in a spreadsheet, acknowledged by email and passed to your team.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onDiscussClick}
                className="h-[48px] px-7 bg-[#2b8bf2] hover:bg-[#1f78dc] text-white font-sans-tight font-medium text-[15px] tracking-[-0.01em] border-0 cursor-pointer transition-colors inline-flex items-center gap-2"
              >
                <span>Discuss my workflow</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Included / Timing / Separate Costs / Readiness Grid */}
          <div className="w-full min-w-0 lg:w-[51%] grid grid-cols-1 border-t border-l border-[#e6e7ea]">
            <div className="border-r border-b border-[#e6e7ea] p-6 sm:p-8 bg-white">
              <h3 className="font-sans-tight font-semibold text-[13px] uppercase tracking-[0.12em] text-[#14161c] mb-4 mt-0">
                Included
              </h3>
              <ul className="m-0 p-0 list-none space-y-2.5">
                {INCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.5]"
                  >
                    <Check className="w-4 h-4 text-[#2b8bf2] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="border-r border-b border-[#e6e7ea] p-6 sm:p-7 bg-white">
                <h3 className="font-sans-tight font-semibold text-[13px] uppercase tracking-[0.12em] text-[#14161c] mb-3 mt-0">
                  Timing
                </h3>
                <p className="m-0 font-sans-tight text-[14px] text-[#7b7f8a] leading-[1.55]">
                  Target delivery: five working days after the scope is approved and all
                  required access, accounts and content are ready. If a third-party
                  dependency changes the timeline, we agree the revised date before
                  continuing.
                </p>
              </div>

              <div className="border-r border-b border-[#e6e7ea] p-6 sm:p-7 bg-white">
                <h3 className="font-sans-tight font-semibold text-[13px] uppercase tracking-[0.12em] text-[#14161c] mb-3 mt-0">
                  Separate costs and exclusions
                </h3>
                <p className="m-0 font-sans-tight text-[14px] text-[#7b7f8a] leading-[1.55]">
                  Software subscriptions, API usage, WhatsApp messages and calling charges
                  are not included. I list any expected charges before you agree.
                  Additional workflows, custom apps, voice agents, extra channels, ongoing
                  maintenance and new features need a separate quote. The written quote
                  confirms any applicable taxes and the final amount payable.
                </p>
              </div>
            </div>

            <div className="border-r border-b border-[#e6e7ea] p-6 sm:p-8 bg-[#f8f9fb]">
              <h3 className="font-sans-tight font-semibold text-[13px] uppercase tracking-[0.12em] text-[#14161c] mb-3 mt-0">
                How we decide it is ready
              </h3>
              <p className="m-0 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.55]">
                We agree the test cases first: the right information reaches the right
                destination, approved messages are used, duplicate and failed runs are
                handled as scoped, and your team knows how to take over.
              </p>
              <p className="mt-3 mb-0 font-sans-tight text-[14px] text-[#14161c] leading-[1.55]">
                No guaranteed revenue, booking uplift or hours-saved figures. We can
                measure the workflow against your starting process once it is in use.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Process: How it works */}
      <div id="how-it-works-section" className="mt-20 sm:mt-28 pt-14 sm:pt-20 border-t border-[#e6e7ea]">
        <div className="mb-10 sm:mb-12">
          <div className="font-sans-tight text-[12px] uppercase tracking-[0.14em] text-[#2b8bf2] font-medium mb-2">
            PROCESS
          </div>
          <h2
            className="font-serif-editorial text-[#14161c] m-0"
            style={{
              fontSize: 'clamp(32px, 3.4vw, 48px)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
            }}
          >
            How it works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#e6e7ea]">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="border-r border-b border-[#e6e7ea] p-6 sm:p-8 bg-white flex flex-col justify-between"
            >
              <h3 className="font-serif-editorial text-[24px] leading-[1.15] tracking-[-0.02em] text-[#14161c] mt-0 mb-3">
                {item.step}
              </h3>
              <p className="m-0 font-sans-tight text-[14.5px] text-[#7b7f8a] leading-[1.55]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FAQ: Questions before we start */}
      <div id="faq-section" className="mt-20 sm:mt-28 pt-14 sm:pt-20 border-t border-[#e6e7ea]">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16">
          <div className="lg:w-[36%]">
            <div className="font-sans-tight text-[12px] uppercase tracking-[0.14em] text-[#2b8bf2] font-medium mb-2">
              FAQ
            </div>
            <h2
              className="font-serif-editorial text-[#14161c] m-0"
              style={{
                fontSize: 'clamp(32px, 3.4vw, 48px)',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
              }}
            >
              Questions before we start
            </h2>
          </div>

          <div className="lg:w-[64%] border-t border-[#e6e7ea]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="border-b border-[#e6e7ea]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer group"
                  >
                    <span className="font-sans-tight font-medium text-[16px] sm:text-[17px] text-[#14161c] group-hover:text-[#2b8bf2] transition-colors">
                      {faq.q}
                    </span>
                    <span className="text-[#7b7f8a] group-hover:text-[#14161c] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-0 mb-5 pr-8 font-sans-tight text-[15px] text-[#7b7f8a] leading-[1.55]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
