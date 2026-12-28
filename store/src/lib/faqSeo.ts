import { plainText } from "@/components/RichText";

/** schema.org questions and answers for a page that shows them (the FAQ, the guides). */
export const faqEntities = (items: { question: string; answer: string }[]) =>
  items.map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: { "@type": "Answer", text: plainText(q.answer) },
  }));
