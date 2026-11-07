import Icon from "@/components/ui/Icon";

export default function StarRating({ rating = 5, max = 5, className = "" }) {
  const value = Math.max(0, Math.min(max, Math.round(Number(rating) || 0)));

  return (
    <div
      className={`flex gap-1 text-brand-500 ${className}`}
      role="img"
      aria-label={`${value} out of ${max} stars`}
    >
      {Array.from({ length: max }, (_, index) => (
        <Icon
          key={index}
          name="star"
          className={`w-4 h-4 ${index < value ? "" : "text-stone-300"}`}
        />
      ))}
    </div>
  );
}
