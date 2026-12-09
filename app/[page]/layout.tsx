export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="mx-6 max-w-3xl py-16 sm:mx-auto">{children}</div>
    </div>
  );
}
