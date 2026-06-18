'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { settingsApi } from '@/app/_lib/api';
import { Eye, EyeOff, Loader2, Save } from 'lucide-react';

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [maskedKey, setMaskedKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    settingsApi
      .getApiKey()
      .then((status) => {
        setHasKey(status.has_key);
        setMaskedKey(status.masked_key || '');
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!apiKey.trim()) return;
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const result = await settingsApi.setApiKey(apiKey);
      setHasKey(result.has_key);
      setMaskedKey(result.masked_key || '');
      setApiKey('');
      setSuccess('API key saved successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[200px]">Loading...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Settings</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>OpenAI API Key</CardTitle>
            <CardDescription>
              Add your own OpenAI API key for pattern parsing. If not set, the default key will be used.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {hasKey && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Current key: </span>
                <code className="text-sm font-mono">
                  {showKey ? maskedKey : maskedKey.replace(/./g, '*')}
                </code>
                <Button variant="ghost" size="sm" onClick={() => setShowKey(!showKey)} className="ml-2">
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="apikey">{hasKey ? 'Add New Key' : 'API Key'}</Label>
              <Input
                id="apikey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-..."
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}
            {success && <p className="text-sm text-green-600">{success}</p>}

            <Button onClick={handleSave} disabled={saving || !apiKey.trim()}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
              Save API Key
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}