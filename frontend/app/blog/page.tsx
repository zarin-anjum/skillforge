import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import Image from 'next/image';
const POSTS = [
  {slug:'getting-started-react-2024',title:'Getting Started with React in 2024',excerpt:'Everything you need to know to build modern React applications.',date:'Jun 1, 2025',readTime:'8 min',image:'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&q=80',category:'Web Development'},
  {slug:'ai-learning-paths',title:'How AI is Transforming Online Education',excerpt:'Personalized learning paths are changing outcomes for students worldwide.',date:'May 20, 2025',readTime:'6 min',image:'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&q=80',category:'AI & Learning'},
  {slug:'python-data-science',title:'Python for Data Science: A Practical Guide',excerpt:'The Python libraries and skills that matter most for data science careers.',date:'May 10, 2025',readTime:'10 min',image:'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=640&q=80',category:'Data Science'},
];
export default function BlogPage() {
  return (
    <><Navbar /><main className="container-wide py-16">
      <div className="text-center mb-12"><h1 className="section-title">The SkillForge Blog</h1><p className="section-subtitle">Insights on tech, learning, and career growth</p></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {POSTS.map(p=>(
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card overflow-hidden flex flex-col group">
            <div className="relative h-48 overflow-hidden"><Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300"/></div>
            <div className="p-5 flex flex-col gap-2 flex-1">
              <div className="flex gap-2 text-xs" style={{color:'rgb(var(--color-text-muted))'}}><span>{p.date}</span><span>·</span><span>{p.readTime} read</span></div>
              <h2 className="font-bold">{p.title}</h2>
              <p className="text-sm line-clamp-2" style={{color:'rgb(var(--color-text-muted))'}}>{p.excerpt}</p>
              <span className="text-sm font-medium mt-auto" style={{color:'rgb(var(--color-primary))'}}>Read more →</span>
            </div>
          </Link>
        ))}
      </div>
    </main><Footer /></>
  );
}
