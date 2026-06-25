import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Target, Globe, BookOpen, Users } from 'lucide-react';
export default function AboutPage() {
  const items = [
    {icon:Target,title:'Our Vision',text:'A world where geography or budget never prevents anyone from reaching their potential.'},
    {icon:Globe,title:'Our Reach',text:'Learners from 120+ countries. We partner with industry leaders to keep content cutting-edge.'},
    {icon:BookOpen,title:'Our Courses',text:'Built by practitioners. Practical, immediately applicable skills with no fluff.'},
    {icon:Users,title:'Our Community',text:'500,000+ learners who share knowledge and celebrate achievements together.'},
  ];
  return (<><Navbar/><main className="container-wide py-16">
    <div className="max-w-3xl mx-auto text-center mb-16">
      <h1 className="section-title">Our Mission</h1>
      <p className="section-subtitle">SkillForge was built on one belief: quality education should be accessible to everyone.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {items.map(({icon:Icon,title,text})=>(
        <div key={title} className="card p-8 flex flex-col gap-4">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center"><Icon className="w-5 h-5 text-white"/></div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p style={{color:'rgb(var(--color-text-muted))'}}>{text}</p>
        </div>
      ))}
    </div>
  </main><Footer/></>);
}