import { PersistedGate } from "@/store/PersistedGate";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PersistedGate>{children}</PersistedGate>;
}
