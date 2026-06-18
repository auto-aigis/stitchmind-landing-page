'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/app/_components/AuthProvider';
import { authApi } from '@/app/_lib/api';
import type { Subscription } from '@/app/_lib/types';
import { Settings, CreditCard, Loader2 } from 'lucide-react';

export default function AccountPage() {
  const { user, refresh } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi
      .subscription()
      .then(setSubscription)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center min-h-[200px]">Loading...</div>;
  }

  const tier = user?.tier || 'free';
  const tierLabel = { free: 'Free', maker: 'Maker', pro: 'Pro' }[tier];

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Account</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Email</span>
              <span className="font-medium text-gray-900">{user?.email}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Display Name</span>
              <span className="font-medium text-gray-900">{user?.display_name || 'Not set'}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">Current Plan</span>
              <Badge variant={tier === 'pro' ? 'default' : tier === 'maker' ? 'secondary' : 'outline'}>
                {tierLabel}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Usage</CardTitle>
            <CardDescription>Your current usage and limits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">WIP Projects</span>
              <span className="font-medium text-gray-900">
                {subscription?.wip_used || 0} / {subscription?.wip_limit === Infinity ? '∞' : subscription?.wip_limit}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Pattern Parses</span>
              <span className="font-medium text-gray-900">Unlimited</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">Subscription Status</span>
              <span className="font-medium text-gray-900 capitalize">{subscription?.status || 'Active'}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Subscription</CardTitle>
            <CardDescription>Manage your subscription</CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Link href="/pricing" className="flex-1">
              <Button variant="outline" className="w-full">
                <CreditCard className="w-4 h-4 mr-2" />
                View Plans
              </Button>
            </Link>
            <Link href="/settings" className="flex-1">
              <Button variant="outline" className="w-full">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}