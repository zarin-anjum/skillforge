import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
const FAQS = [
  {q:"How do I enroll?",a:"Click Enroll Now on any course. Free courses are instant. Paid courses require checkout."},
  {q:"Can I learn at my own pace?",a:"Yes. All courses are self-paced with lifetime access."},
  {q:"What is the AI Learning Path?",a:"Our AI generates a personalized multi-week study plan based on your goals and history."},
  {q:"Do I earn a certificate?",a:"Yes, upon 100% completion you earn a shareable certificate."},
  {q:"Refund policy?",a:"30-day money-back guarantee, no questions asked."},
  {q:"How do I become an instructor?",a:"Apply from your dashboard. Use our AI Course Generator to draft your first course instantly."},
];
export default function FAQPage() {
  return (<><Navbar/><main className="container-wide py-16 max-w-3xl mx-auto">
    <h1 className="section-title text-center mb-12">Frequently Asked Questions</h1>
    <div className="flex flex-col gap-4">
      {FAQS.map(({q,a})=>(
        <details key={q} className="card p-6 cursor-pointer">
          <summary className="font-semibold list-none">{q}</summary>
          <p className="mt-3 text-sm" style={{color:"rgb(var(--color-text-muted))"}}>{a}</p>
        </details>
      ))}
    </div>
  </main><Footer/></>);
}