'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AlertTriangle, CheckCircle, FileText, Loader2, Upload } from 'lucide-react';
import { parseApi, projectApi } from '@/app/_lib/api';
import { useAuth } from '@/app/_components/AuthProvider';
import type { ParsedPattern } from '@/app/_lib/types';

export default function ParsePage() {
  const router = useRouter();
  const { subscription, user } = useAuth();
  const [rawText, setRawText] = useState('');
  const [result, setResult] = useState<ParsedPattern | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedProjectId, setSavedProjectId] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleParse = async () => {
    if (!rawText.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const detectSizing = user?.tier === 'pro';
      const data = await parseApi.parse(rawText, detectSizing);
      setResult(data);
      setProjectTitle('My New Project');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Parse failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const text = await file.text();
      setRawText(text);
    } catch {
      setError('Failed to read file');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProject = async () => {
    if (!result || !projectTitle.trim()) return;
    setSaving(true);
    try {
      const rows = result.rows.map((row) => ({
        row_number: row.row_number,
        instruction: row.instruction,
        is_flagged: row.is_flagged,
        flag_type: row.flag_type,
      }));
      const project = await projectApi.create(projectTitle, result.id, rows);
      setSavedProjectId(project.id);
    } catch (err) {
      if (err instanceof Error && err.message.includes('WIP limit')) {
        setError('WIP limit reached. Upgrade to create more projects.');
      } else {
        setError(err instanceof Error ? err.message : 'Failed to save project');
      }
    } finally {
      setSaving(false);
    }
  };

  const isPro = user?.tier === 'pro';

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Parse Pattern</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pattern Input</CardTitle>
            <CardDescription>Paste your knitting or crochet pattern below</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pattern">Raw Pattern Text</Label>
              <Textarea
                id="pattern"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="K2, P2, k2tog, yo, CDD, sc2tog, ssk..."
                className="min-h-[300px] font-mono text-sm"
              />
            </div>
            <div className="flex gap-2">
              <Input
                type="file"
                accept=".txt,.pdf,.md"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="flex-1"
              />
              {file && (
                <Button variant="outline" onClick={handleFileUpload} disabled={uploading}>
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                </Button>
              )}
            </div>
            <Button onClick={handleParse} disabled={loading || !rawText.trim()} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Parsing...
                </>
              ) : (
                'Parse Pattern'
              )}
            </Button>
            {error && <p className="text-sm text-red-600">{error}</p>}
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Parsed Instructions</CardTitle>
              <CardDescription>{result.rows.length} rows · {result.has_sizing_notes && 'Sizing notes detected'}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="max-h-[400px] overflow-y-auto space-y-2 pr-2">
                {result.rows.map((row) => (
                  <div
                    key={row.row_number}
                    className={`p-3 rounded-lg border ${
                      row.is_flagged
                        ? row.flag_type === 'sizing'
                          ? 'bg-blue-50 border-blue-200'
                          : 'bg-amber-50 border-amber-200'
                        : 'bg-white border-gray-200'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-sm font-medium text-gray-500 min-w-[40px]">
                        Row {row.row_number}
                      </span>
                      <span className="text-sm text-gray-900 flex-1">{row.instruction}</span>
                      {row.is_flagged && (
                        <Badge
                          variant={row.flag_type === 'sizing' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {row.flag_type === 'sizing' ? 'Sizing' : 'Review'}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-200">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="My knitting project"
                />
                <div className="flex gap-2">
                  <Button onClick={handleSaveProject} disabled={saving || !projectTitle.trim()} className="flex-1">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <CheckCircle className="w-4 h-4 mr-2" />}
                    Save as Project
                  </Button>
                  {savedProjectId && (
                    <Button variant="outline" onClick={() => router.push(`/projects/${savedProjectId}`)}>
                      View Project
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}