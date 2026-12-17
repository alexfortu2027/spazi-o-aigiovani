import AppShell from "@/components/AppShell";

export default function PageLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}