import prisma from "@/lib/db";
import { requireUser } from "@/lib/permissions";
import { WishlistCard } from "@/components/account/WishlistCard";

export default async function WishlistPage() {
  const session = await requireUser();
  
  const wishlistedItems = await prisma.wishlist.findMany({
    where: { userId: session.id },
    include: { stay: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          Wishlist
        </h1>
        <p className="text-forest-900/70">
          Your saved stays for future journeys.
        </p>
      </div>

      {wishlistedItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-soft border border-sand-100 flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 text-red-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-forest-900 mb-2">Your wishlist is empty</h3>
          <p className="text-forest-900/60 mb-6 max-w-md">
            Save your favorite properties while exploring to easily find them later.
          </p>
          <a href="/explore" className="px-6 py-3 bg-forest-900 text-sand-50 rounded-full font-medium hover:bg-forest-800 transition-colors">
            Explore Stays
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedItems.map((item) => (
            <WishlistCard key={item.id} wishlistId={item.id} stay={item.stay} />
          ))}
        </div>
      )}
    </div>
  );
}
