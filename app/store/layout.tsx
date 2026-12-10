export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100dvh-4.5rem)] w-full bg-monkya-canvas text-monkya-cream">
      {children}
    </div>
  );
}
