import Link from "next/link";
import { PremiumButton } from "@/components/ui/PremiumButton";

export default function NotFound() {
  return (
    <main className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-serif text-neutral/20 mb-6">404</h1>
      <h2 className="text-3xl md:text-4xl font-serif text-neutral mb-4">
        Page not found
      </h2>
      <p className="text-neutral/60 mb-8 max-w-md mx-auto text-lg">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link href="/">
        <PremiumButton>Return to Homepage</PremiumButton>
      </Link>
    </main>
  );
}
