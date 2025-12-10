import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, X, Shield, Lock, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Feature {
  name: string;
  free: boolean;
  premium: boolean;
}

const features: Feature[] = [
  { name: "Basic Security Assessment", free: true, premium: true },
  { name: "Overall Security Score", free: true, premium: true },
  { name: "Risk Level Indicators", free: true, premium: true },
  { name: "Detailed Remediation Steps", free: false, premium: true },
  { name: "Executive Summary Report", free: false, premium: true },
  { name: "PDF Export with Charts", free: false, premium: true },
  { name: "Framework Comparison", free: false, premium: true },
  { name: "Priority Support", free: false, premium: true },
];

interface PremiumPaywallProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpgrade?: () => void;
}

export function PremiumPaywall({ open, onOpenChange, onUpgrade }: PremiumPaywallProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" data-testid="dialog-premium-paywall">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <DialogTitle className="text-2xl">Upgrade to Premium</DialogTitle>
          </div>
          <DialogDescription>
            Unlock detailed insights, remediation guidance, and comprehensive reports
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="col-span-1" />
          <div className="text-center">
            <Badge variant="secondary" className="mb-2">Free</Badge>
          </div>
          <div className="text-center">
            <Badge className="mb-2">Premium</Badge>
          </div>

          {features.map((feature) => (
            <>
              <div key={feature.name} className="text-sm py-2">
                {feature.name}
              </div>
              <div className="flex justify-center py-2">
                {feature.free ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <X className="h-5 w-5 text-muted-foreground/50" />
                )}
              </div>
              <div className="flex justify-center py-2">
                {feature.premium ? (
                  <Check className="h-5 w-5 text-green-600" />
                ) : (
                  <X className="h-5 w-5 text-muted-foreground/50" />
                )}
              </div>
            </>
          ))}
        </div>

        <div className="mt-8 p-6 bg-muted rounded-lg text-center">
          <p className="text-3xl font-bold">$29</p>
          <p className="text-sm text-muted-foreground">per month</p>
          <Button
            className="w-full mt-4"
            size="lg"
            onClick={() => {
              console.log("Stripe checkout triggered");
              onUpgrade?.();
            }}
            data-testid="button-upgrade-premium"
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Upgrade Now
          </Button>
          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Lock className="h-3 w-3" />
              Secure Payment
            </div>
            <div>Cancel Anytime</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
