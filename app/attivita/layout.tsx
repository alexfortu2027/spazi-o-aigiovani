import AppShell from "@/components/AppShell";

export default function AttivitaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
