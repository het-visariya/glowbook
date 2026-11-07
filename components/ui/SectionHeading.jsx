export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className = "",
}) {
  const isCentre = align === "center";
  const onDark = tone === "dark";

  return (
    <div
      className={`flex flex-col ${
        action ? "md:flex-row md:items-end md:justify-between" : ""
      } ${isCentre ? "text-center items-center" : ""} ${className}`}
    >
      <div className={isCentre ? "max-w-2xl" : ""}>
        {eyebrow ? (
          <span
            className={`block text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ${
              onDark ? "text-brand-400" : "text-brand-700"
            }`}
          >
            {eyebrow}
          </span>
        ) : null}
        <h2
          className={`text-3xl md:text-4xl tracking-tight ${
            onDark ? "text-white" : "text-espresso-900"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`text-sm font-light mt-2 ${
              onDark ? "text-stone-300" : "text-stone-500"
            } ${isCentre ? "mx-auto" : ""}`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="mt-4 md:mt-0 shrink-0">{action}</div> : null}
    </div>
  );
}
