import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Shield, FileText, BarChart3, HeadphonesIcon, Zap } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Detailed Remediation Steps",
    description: "Get step-by-step guidance on how to fix each security gap identified in your assessment.",
  },
  {
    icon: BarChart3,
    title: "Executive Summary Reports",
    description: "Generate professional PDF reports suitable for board meetings and stakeholder presentations.",
  },
  {
    icon: Shield,
    title: "Framework Comparison",
    description: "Compare your posture across CIS, NIST CSF, and ISO 27001 frameworks side-by-side.",
  },
  {
    icon: Zap,
    title: "Priority Scoring",
    description: "Smart prioritization of remediation actions based on risk and implementation effort.",
  },
  {
    icon: HeadphonesIcon,
    title: "Priority Support",
    description: "Get dedicated support from our security experts when you need guidance.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      "Basic security assessment",
      "Overall security score",
      "Risk level indicators",
      "Up to 2 assessments/month",
    ],
    cta: "Current Plan",
    current: true,
  },
  {
    name: "Premium",
    price: "$29",
    period: "per month",
    popular: true,
    features: [
      "Everything in Free, plus:",
      "Detailed remediation steps",
      "Executive summary reports",
      "PDF export with charts",
      "Framework comparison",
      "Unlimited assessments",
      "Priority support",
    ],
    cta: "Upgrade Now",
    current: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "per year",
    features: [
      "Everything in Premium, plus:",
      "Custom frameworks",
      "Team collaboration",
      "SSO integration",
      "API access",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    current: false,
  },
];

export default function PremiumPage() {
  return (
    <div className="flex-1 overflow-auto p-6 md:p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <Badge className="mb-4">Premium Features</Badge>
          <h1 className="text-4xl font-bold mb-4">
            Unlock Your Full Security Potential
          </h1>
          <p className="text-lg text-muted-foreground">
            Get detailed insights, actionable remediation guidance, and professional 
            reports to strengthen your organization's security posture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={plan.popular ? "border-primary relative" : ""}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">/{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.current ? "secondary" : "default"}
                  disabled={plan.current}
                  onClick={() => console.log(`${plan.name} plan selected`)}
                  data-testid={`button-select-${plan.name.toLowerCase()}`}
                >
                  {plan.current ? (
                    plan.cta
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4 mr-2" />
                      {plan.cta}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-center">What You Get with Premium</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Ready to Upgrade?</h2>
            <p className="mb-6 opacity-90">
              Start with a 14-day free trial. No credit card required.
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => console.log("Start trial clicked")}
              data-testid="button-start-trial"
            >
              Start Free Trial
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
