import { FiStar } from 'react-icons/fi';

export default function TestimonialCard({ name, avatar, rating, text }) {
  return (
    <div className="bg-[rgba(30,50,35,0.85)] backdrop-blur-xl border border-white/10 rounded-2xl p-5 max-w-sm">
      <div className="flex items-center gap-3 mb-3">
        <img
          src={avatar}
          alt={name}
          className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
        />
        <div>
          <h4 className="text-sm font-medium text-text-primary">{name}</h4>
          <div className="flex gap-0.5">
            {Array.from({ length: rating }, (_, i) => (
              <FiStar key={i} size={12} className="text-gold-light fill-gold-light" />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">{text}</p>
    </div>
  );
}
