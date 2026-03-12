import { Header, Footer } from "@/components/chrome";
import { DiscoveryFlow } from "@/components/discovery-flow";

export default function DashboardPage() {
  return (
    <main className="px-4 py-4 md:px-6">
      <Header showProfile />
      <section className="mx-auto mt-8 w-full max-w-7xl">
        <DiscoveryFlow />
      </section>
      <Footer />
    </main>
  );
}
