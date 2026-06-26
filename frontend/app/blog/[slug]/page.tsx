import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const POSTS: Record<
  string,
  {
    title: string;
    date: string;
    readTime: string;
    category: string;
    author: string;
    content: string;
  }
> = {
  "getting-started-react-2024": {
    title: "Getting Started with React in 2024",
    date: "June 1, 2025",
    readTime: "8 min",
    category: "Web Development",
    author: "Sarah Chen",
    content: `React remains the most popular JavaScript library for building user interfaces, and for good reason. Its component-based architecture, massive ecosystem, and strong community make it an excellent choice for projects of all sizes.

**Setting Up Your Environment**

The recommended way to start a new React project in 2024 is with Next.js using the App Router. It gives you server-side rendering, file-based routing, and optimized image handling out of the box.

Run: npx create-next-app@latest my-app --typescript --tailwind --app

**Understanding Components**

React is built around components — reusable pieces of UI. Every piece of your interface, from a button to an entire page, is a component. Components can be functional (using hooks) or class-based (legacy).

**Hooks You Should Know**

useState manages local state. useEffect handles side effects like API calls. useContext shares state across components without prop drilling. useQuery from TanStack Query is the gold standard for server state management.

**Next Steps**

Once comfortable with the basics, explore: TanStack Query for data fetching, Zustand for global state, Tailwind CSS for styling, and TypeScript for type safety. These four tools together cover 90% of what you need to build production-grade applications.`,
  },
  "ai-learning-paths": {
    title: "How AI is Transforming Online Education",
    date: "May 20, 2025",
    readTime: "6 min",
    category: "AI & Learning",
    author: "SkillForge Team",
    content: `Personalized learning is no longer a marketing buzzword. AI models can now analyze a learner's history, goals, and pace to generate study plans that genuinely adapt to the individual.

**The Problem with Generic Curricula**

Traditional online courses offer the same content to everyone. A beginner and an experienced developer are handed identical material, leading to frustration on both ends. This one-size-fits-all approach is inefficient.

**What AI Changes**

Modern language models can ingest your completed course history, your stated career goal, and the time you have available per week — then produce a phased learning plan that fills your specific skill gaps.

At SkillForge, our AI Learning Path feature does exactly this. It cross-references your enrolled courses against your stated goal, identifies gaps, and recommends a sequence with estimated timelines and milestone markers.

**The Results**

Early data from our beta shows learners following AI-generated paths complete courses 40% faster and report 2x higher satisfaction scores compared to self-directed browsing.

**What's Next**

We're working on real-time adaptation — if you consistently pause on certain lesson types, the AI will suggest supplementary material automatically. The future of education is genuinely personal.`,
  },
  "python-data-science": {
    title: "Python for Data Science: A Practical Guide",
    date: "May 10, 2025",
    readTime: "10 min",
    category: "Data Science",
    author: "David Park",
    content: `Python dominates data science for good reasons: clean syntax, massive libraries, and a community that produces tutorials for virtually every use case. But which libraries actually matter?

**The Core Stack**

NumPy is the foundation. Everything else is built on top of its array operations. You don't need to master it, but you need to understand it.

Pandas is where you'll spend most of your time. DataFrames make data manipulation intuitive. Learn groupby, merge, pivot_table, and you're 80% of the way there.

Matplotlib and Seaborn handle visualisation. Start with Seaborn — it produces publication-quality charts with far less code.

**Machine Learning**

Scikit-learn is your first stop for classical ML. It has consistent APIs for every algorithm — once you learn one, you understand them all.

For deep learning, start with PyTorch rather than TensorFlow. It's more Pythonic, easier to debug, and now dominates research.

**The Overlooked Skill: Data Cleaning**

Real datasets are messy. 70% of a data scientist's time is cleaning data, not building models. Invest in learning pandas thoroughly before rushing to algorithms.

**Project-Based Learning**

Don't just follow tutorials. Pick a dataset from Kaggle that genuinely interests you and build something. The struggle of a real project teaches more than any course can.`,
  },
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS[slug];
  if (!post)
    return (
      <>
        <Navbar />
        <main className="container-wide py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link href="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </main>
        <Footer />
      </>
    );

  return (
    <>
      <Navbar />
      <main className="container-wide py-12 max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="flex items-center gap-2 text-sm mb-8"
          style={{ color: "rgb(var(--color-text-muted))" }}
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 text-white"
          style={{ background: "rgb(var(--color-primary))" }}
        >
          {post.category}
        </span>
        <h1 className="text-4xl font-bold mb-4 leading-tight">{post.title}</h1>
        <div
          className="flex gap-4 text-sm mb-10 pb-6 border-b"
          style={{
            color: "rgb(var(--color-text-muted))",
            borderColor: "rgb(var(--color-border))",
          }}
        >
          <span>By {post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime} read</span>
        </div>

        <div
          className="prose max-w-none text-base leading-8 space-y-4"
          style={{ color: "rgb(var(--color-text))" }}
        >
          {post.content.split("\n\n").map((para, i) => {
            if (para.startsWith("**") && para.endsWith("**")) {
              return (
                <h2 key={i} className="text-xl font-bold mt-8 mb-2">
                  {para.replace(/\*\*/g, "")}
                </h2>
              );
            }
            if (para.includes("**")) {
              const parts = para.split(/(\*\*.*?\*\*)/g);
              return (
                <p key={i}>
                  {parts.map((p, j) =>
                    p.startsWith("**") ? (
                      <strong key={j}>{p.replace(/\*\*/g, "")}</strong>
                    ) : (
                      p
                    ),
                  )}
                </p>
              );
            }
            return (
              <p key={i} style={{ color: "rgb(var(--color-text-muted))" }}>
                {para}
              </p>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
