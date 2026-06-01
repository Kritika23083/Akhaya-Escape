import { Image, Video, ShieldCheck, HeadphonesIcon } from "lucide-react";
import { TrustBadge } from "../ui/TrustBadge";

export function TrustStrip() {
  return (
    <section className="py-12 bg-white relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-wrap justify-between items-center gap-8 max-w-5xl mx-auto">
          <TrustBadge title="Verified Photos" icon={Image} />
          <TrustBadge title="Real Room Videos" icon={Video} />
          <TrustBadge title="Cleanliness Checked" icon={ShieldCheck} />
          <TrustBadge title="Local Support" icon={HeadphonesIcon} />
        </div>
      </div>
    </section>
  );
}
