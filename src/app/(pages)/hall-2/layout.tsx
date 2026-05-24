import { TransitionManager } from "@/components/examination-hall/TransitionManager";

export default function TycoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TransitionManager />
      {children}
    </>
  );
}
