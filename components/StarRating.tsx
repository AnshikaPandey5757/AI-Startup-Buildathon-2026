interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  count?: number;
}

export default function StarRating({ rating, size = "md", showCount = false, count }: StarRatingProps) {
  const sz = { sm: 12, md: 16, lg: 20 }[size];
  const textCls = size === "sm" ? "text-xs" : "text-sm";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled  = star <= Math.floor(rating);
          const partial = !filled && star === Math.ceil(rating) && rating % 1 > 0;
          const pct     = Math.round((rating % 1) * 100);

          return (
            <svg key={star} width={sz} height={sz} viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id={`star-grad-${star}`}>
                  <stop offset={`${filled ? 100 : partial ? pct : 0}%`} stopColor="#C9952A" />
                  <stop offset={`${filled ? 100 : partial ? pct : 0}%`} stopColor="#E5E7EB" />
                </linearGradient>
              </defs>
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={`url(#star-grad-${star})`}
                stroke="none"
              />
            </svg>
          );
        })}
      </div>
      <span className={`font-semibold text-charcoal ${textCls}`}>{rating.toFixed(1)}</span>
      {showCount && count != null && (
        <span className={`text-muted ${textCls}`}>({count.toLocaleString("en-IN")})</span>
      )}
    </div>
  );
}
