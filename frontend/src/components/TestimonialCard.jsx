export default function TestimonialCard({ testimonial }) {
  return (
    <div className="border-l-2 border-gold pl-5 py-1">
      <p className="text-paper/90 leading-relaxed italic">“{testimonial.quote}”</p>
      <p className="mt-3 font-mono text-xs uppercase tracking-wide text-gold">
        {testimonial.name} · {testimonial.role}
      </p>
    </div>
  );
}
