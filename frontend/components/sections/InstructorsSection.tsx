const INSTRUCTORS = [
  { name: 'Sarah Chen', role: 'Senior Frontend Engineer', avatar: 'https://i.pravatar.cc/120?img=47', courses: 12, students: '25k+' },
  { name: 'David Park', role: 'ML Engineer @ OpenAI', avatar: 'https://i.pravatar.cc/120?img=8', courses: 8, students: '18k+' },
  { name: 'Emma Wilson', role: 'Principal UX Designer', avatar: 'https://i.pravatar.cc/120?img=25', courses: 6, students: '12k+' },
  { name: 'Carlos Mendes', role: 'AWS Solutions Architect', avatar: 'https://i.pravatar.cc/120?img=13', courses: 10, students: '30k+' },
];

export default function InstructorsSection() {
  return (
    <section className="container-wide py-20">
      <div className="text-center mb-12">
        <h2 className="section-title">Learn from the Best</h2>
        <p className="section-subtitle">Our instructors are industry practitioners with proven track records</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {INSTRUCTORS.map(ins => (
          <div key={ins.name} className="card p-6 flex flex-col items-center gap-3 text-center">
            <img src={ins.avatar} alt={ins.name} className="w-20 h-20 rounded-full object-cover border-4" style={{ borderColor: 'rgb(var(--color-border))' }} />
            <div>
              <p className="font-semibold text-sm">{ins.name}</p>
              <p className="text-xs mt-0.5" style={{ color: 'rgb(var(--color-text-muted))' }}>{ins.role}</p>
            </div>
            <div className="flex gap-4 text-xs" style={{ color: 'rgb(var(--color-text-muted))' }}>
              <span><strong>{ins.courses}</strong> courses</span>
              <span><strong>{ins.students}</strong> students</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
