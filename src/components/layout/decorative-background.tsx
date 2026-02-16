"use client";

export function DecorativeBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden
    >
      {/* Soft gradient wash - barely there, adds depth without texture */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(140, 198, 63, 0.03) 0%, transparent 50%), radial-gradient(ellipse 80% 60% at 100% 100%, rgba(26, 77, 46, 0.02) 0%, transparent 40%)",
        }}
      />
    </div>
  );
}
