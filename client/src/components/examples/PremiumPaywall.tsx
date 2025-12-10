import { useState } from "react";
import { PremiumPaywall } from "../PremiumPaywall";
import { Button } from "@/components/ui/button";

export default function PremiumPaywallExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Show Premium Paywall</Button>
      <PremiumPaywall
        open={open}
        onOpenChange={setOpen}
        onUpgrade={() => console.log("Upgrade clicked")}
      />
    </div>
  );
}
