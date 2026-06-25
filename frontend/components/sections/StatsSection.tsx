export default function StatsSection() {
  const stats = [
    { value: '500K+', label: 'Active Learners' },
    { value: '200+', label: 'Expert Courses' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '50+', label: 'Top Instructors' },
  ];
  return (
    <section className="border-y" style={{ borderColor: 'rgb(var(--color-border))', backgroundColor: 'rgb(var(--color-surface))' }}>
      <div className="container-wide py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(s => (
          <div key={s.label} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gradient">{s.value}</div>
            <div className="text-sm mt-1" style={{ color: 'rgb(var(--color-text-muted))' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
