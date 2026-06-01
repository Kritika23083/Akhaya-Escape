const fs = require('fs');
const file = 'app/stays/[slug]/page.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'import { PremiumButton } from "@/components/ui/PremiumButton";',
  'import { PremiumButton } from "@/components/ui/PremiumButton";\nimport { BookingWidget } from "@/components/ui/BookingWidget";'
);

content = content.replace(
  /  \/\/ Calculate base price total for a mock 2-night stay\n  const mockNights = 2;\n  const mockBaseTotal = stay\.pricePerNight \* mockNights;/g,
  ''
);

const startIdx = content.indexOf('          {/* Sticky Booking Sidebar - Right Column */}');
const endIdx = content.indexOf('    </main>');

if (startIdx !== -1 && endIdx !== -1) {
  const before = content.slice(0, startIdx);
  const after = content.slice(endIdx);
  const replacement = `          {/* Sticky Booking Sidebar - Right Column */}
          <div className="w-full lg:w-[400px] shrink-0">
            <BookingWidget stay={stay} />
          </div>
        </div>
      </div>
`;
  fs.writeFileSync(file, before + replacement + after);
  console.log("Patched successfully");
} else {
  console.log("Could not find start or end index");
}
