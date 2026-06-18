'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Check, Zap, Crown, Sparkles, Loader2 } from 'lucide-react';
import { paymentApi, authApi } from '@/app/_lib/api';
import { useAuth } from '@/app/_components/AuthProvider';

const TIERS = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Unlimited pattern parses',
      '2 WIP project slots',
      '~20 basic yarns',
      'Text export only',
    ],
    cta: 'Current Plan',
    ctaVariant: 'outline' as const,
  },
  {
    id: 'maker',
    name: 'Maker',
    monthlyPrice: 5,
    yearlyPrice: 48,
    features: [
      'Unlimited pattern parses',
      '10 WIP project slots',
      'Full yarn database',
      'Yarn substitution suggestions',
      'PDF export',
      'Email support',
    ],
    cta: 'Upgrade',
    ctaVariant: 'default' as const,
    icon: Zap,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 11,
    yearlyPrice: 100,
    features: [
      'Everything in Maker',
      'Unlimited WIP projects',
      'AI sizing notes',
      'Priority support',
      'Shareable project cards',
    ],
    cta: 'Upgrade',
    ctaVariant: 'default' as const,
    icon: Crown,
  },
];

function PricingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, refresh } = useAuth();
  const [annual, setAnnual] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState('');

  const checkoutSuccess = searchParams.get('checkout');

  useEffect(() => {
    if (checkoutSuccess === 'success') {
      const txnId = searchParams.get('transaction_id');
      if (txnId) {
        paymentApi.verifyTransaction(txnId).then(() => {
          refresh();
          router.replace('/pricing');
        }).catch(console.error);
      }
    }
  }, [checkoutSuccess, searchParams, router, refresh]);

  const handleSubscribe = async (tierId: string) => {
    if (tierId === 'free') return;
    if (!user) {
      router.push('/login');
      return;
    }

    setLoading(tierId);
    setError('');

    try {
      const billingInterval = annual ? 'yearly' : 'monthly';
      const { price_id, client_token } = await paymentApi.checkout(tierId, billingInterval);

      if (typeof window !== 'undefined' && (window as any).Paddle) {
        (window as any).Paddle.Environment.set('sandbox');
        (window as any).Paddle.Checkout.open({
          items: [{ priceId: price_id, quantity: 1 }],
          customData: { user_id: user.id },
          settings: { displayMode: 'overlay' },
        });
      } else {
        console.error('Paddle not loaded');
        setError('Payment system not loaded. Please refresh and try again.');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Checkout failed');
    } finally {
      setLoading(null);
    }
  };

  const currentTier = user?.tier || 'free';

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">Pricing</h1>
        <p className="text-gray-600">Choose the plan that fits your crafting journey</p>
      </div>

      <div className="flex items-center justify-center gap-3 mb-8">
        <Label htmlFor="annual-toggle" className={annual ? 'text-gray-500' : 'font-medium'}>
          Monthly
        </Label>
        <Switch id="annual-toggle" checked={annual} onCheckedChange={setAnnual} />
        <Label htmlFor="annual-toggle" className={annual ? 'font-medium' : 'text-gray-500'}>
          Annual
        </Label>
        {annual && (
          <Badge variant="secondary" className="ml-2">
            Save ~20%
          </Badge>
        )}
      </div>

      {error && <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-lg text-center">{error}</div>}

      <div className="grid gap-6 md:grid-cols-3">
        {TIERS.map((tier) => {
          const price = annual ? tier.yearlyPrice : tier.monthlyPrice;
          const isCurrent = currentTier === tier.id;
          const isLoading = loading === tier.id;

          return (
            <Card
              key={tier.id}
              className={`relative ${tier.id === 'pro' ? 'border-gray-900 ring-1 ring-gray-900' : ''}`}
            >
              {tier.id === 'pro' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gray-900">Most Popular</Badge>
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2">
                  {tier.icon && <tier.icon className="w-5 h-5" />}
                  <CardTitle>{tier.name}</CardTitle>
                </div>
                <CardDescription>
                  {price === 0 ? (
                    <span className="text-2xl font-bold text-gray-900">Free</span>
                  ) : (
                    <span className="text-2xl font-bold text-gray-900">
                      ${annual ? Math.round(tier.yearlyPrice / 12) : price}
                      <span className="text-sm font-normal text-gray-500">/mo</span>
                    </span>
                  )}
                  {annual && price > 0 && (
                    <span className="text-xs text-gray-500 block">${price}/year</span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.ctaVariant}
                  className="w-full"
                  disabled={isCurrent || isLoading}
                  onClick={() => handleSubscribe(tier.id)}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {isCurrent ? 'Current Plan' : tier.cta}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
      <PricingContent />
    </Suspense>
  );
}