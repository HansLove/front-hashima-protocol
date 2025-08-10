"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Fade } from "react-awesome-reveal";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "How does Hashima ensure verifiable scarcity?",
    answer: "Hashima leverages blockchain technology to create tokens with a provable supply limit. By using decentralized networks, each token’s uniqueness and scarcity can be verified transparently, ensuring that no additional tokens can be created beyond the set limit."
  },
  {
    question: "What blockchains does Hashima support?",
    answer: "Hashima supports both the Ethereum Virtual Machine (EVM) and Bitcoin networks. It allows tokens to exist as NFTs on Ethereum or as Ordinals on Bitcoin, offering cross-platform versatility."
  },
  {
    question: "What are Hashima “Ephemerals”?",
    answer: "Ephemerals are a special type of token designed for gaming use cases, such as in Caos House. They incorporate a process of randomness and scarcity verified through Bitcoin mining, making them ideal for unique, game-based digital assets."
  },
  {
    question: "Can I integrate Hashima tokens into my existing platform?",
    answer: "Yes, Hashima is designed to be versatile, allowing easy integration of its tokens into various platforms and applications. With support for multiple blockchains, Hashima tokens can fit into a wide range of ecosystems."
  },
  {
    question: "How is Hashima different from other NFT protocols?",
    answer: "Hashima distinguishes itself by offering verifiable artificial scarcity across multiple blockchains and by introducing innovative features like Ephemerals, which are tailored for gaming environments. This provides an additional layer of randomization and uniqueness not typically found in other NFT protocols."
  },
  {
    question: "Is Hashima decentralized?",
    answer: "Yes, Hashima is fully decentralized. It uses blockchain technology to ensure that all aspects of token creation, scarcity, and verification are transparent and secure without relying on a central authority."
  },
  {
    question: "What are the use cases for Hashima tokens?",
    answer: "Hashima tokens are ideal for a wide range of digital assets, including collectibles, gaming items, and verifiable scarce NFTs. They can be integrated into decentralized applications (dApps), gaming platforms, and marketplaces, offering a secure and transparent way to manage digital scarcity."
  }
];

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pb-16 pt-24">
      <h2 className="text-4xl font-bold mb-2 text-center font-orbitron">
        Answers to your <span className="text-orange-600">questions</span>
      </h2>
      <p className="text-gray-600 text-center mb-12">
       If your have another questions, no doubt and contact us.
      </p>
      <div className="space-y-4">
        <Fade triggerOnce cascade delay={300}>
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`border border-gray-200 rounded-lg overflow-hidden ${
              expandedIndex === index ? "bg-orange-200" : ""
            }`}
          >
            <button
              className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-orange-600"
              onClick={() => toggleQuestion(index)}
              aria-expanded={expandedIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <span className="font-medium text-lg">{item.question}</span>
              {expandedIndex === index ? (
                <ChevronUp className="w-5 h-5 text-orange-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>
            {expandedIndex === index && (
              <div id={`faq-answer-${index}`} className="px-6 py-4 bg-gray-50">
                <p className="text-gray-700">{item.answer}</p>
              </div>
            )}
          </div>
        ))}</Fade>
      </div>
    </div>
  );
}
