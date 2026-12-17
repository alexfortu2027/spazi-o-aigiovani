import AppShell from "@/components/AppShell";

export default function AtletiLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
