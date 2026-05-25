import { OnboardingWizard } from "@/components/onboarding-wizard";

export const metadata = {
  title: "Initialize Workspace | yu",
};

export default function OnboardingPage() {
  return (
    <main className="relative min-h-screen flex flex-col justify-center py-20 px-6 sm:px-12 z-10 max-w-7xl mx-auto w-full">
      {/* We overlay an extra dark vignette specifically for onboarding focus */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)] z-[-1]" />

      <OnboardingWizard />
    </main>
  );
}
