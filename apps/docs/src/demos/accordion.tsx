import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@mate-ui/react';

const questions = [
  {
    question: 'Can I use my own domain?',
    answer: 'Yes. Add a CNAME record that points to mate.example and verify it in settings.',
  },
  {
    question: 'Do links ever expire?',
    answer: 'Only if you set an expiry date or a click limit. Otherwise they keep working.',
  },
  {
    question: 'What do you track?',
    answer: 'Anonymous totals by day, country and device. No personal data is stored.',
  },
];

export default function AccordionDemo() {
  return (
    <Accordion className="w-full max-w-md" defaultValue={[questions[0]!.question]}>
      {questions.map((item) => (
        <AccordionItem key={item.question} value={item.question}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
