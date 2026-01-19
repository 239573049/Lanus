import { Sidebar } from '@/components/layout';

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <main className="flex-1 overflow-auto ml-16">
        {children}
      </main>
    </div>
  );
}
