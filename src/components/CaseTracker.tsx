import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Search, FileText, Clock, AlertCircle } from 'lucide-react';

interface CaseData {
  case_number: string;
  title: string;
  description: string;
  violation_type: string;
  status: string;
  severity: string;
  created_at: string;
  updated_at: string;
}

export function CaseTracker() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  
  const [caseNumber, setCaseNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [caseData, setCaseData] = useState<CaseData | null>(null);
  const [notFound, setNotFound] = useState(false);

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    under_analysis: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    evidence_collected: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    network_linked: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    report_submitted: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
    closed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    escalated: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  };

  const severityColors: Record<string, string> = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!caseNumber.trim()) return;

    setLoading(true);
    setNotFound(false);
    setCaseData(null);

    try {
      // Note: This will work for team members only due to RLS
      // For public tracking, we'd need an edge function
      const { data, error } = await supabase
        .from('cases')
        .select('case_number, title, status, severity, violation_type, created_at, updated_at, description')
        .eq('case_number', caseNumber.trim().toUpperCase())
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          setNotFound(true);
        } else {
          throw error;
        }
        return;
      }

      setCaseData(data as CaseData);

    } catch (error: any) {
      console.error('Error searching case:', error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Search Form */}
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Search className="h-7 w-7 text-primary" />
          </div>
          <CardTitle className="text-2xl">{t('caseStatus')}</CardTitle>
          <CardDescription>
            {language === 'ar'
              ? 'أدخل رقم البلاغ لمتابعة حالته'
              : 'Enter your case number to track its status'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="case_number" className="sr-only">
                {t('enterCaseNumber')}
              </Label>
              <Input
                id="case_number"
                value={caseNumber}
                onChange={(e) => setCaseNumber(e.target.value)}
                placeholder={t('caseNumberPlaceholder')}
                dir="ltr"
                className="font-mono"
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? t('tracking') : t('track')}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Not Found */}
      {notFound && (
        <Card className="border-destructive/50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{t('caseNotFound')}</h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar'
                    ? 'تأكد من صحة رقم البلاغ وحاول مرة أخرى'
                    : 'Please verify the case number and try again'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Case Details */}
      {caseData && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-sm text-muted-foreground" dir="ltr">
                  {caseData.case_number}
                </p>
                <CardTitle className="mt-1">{caseData.title}</CardTitle>
              </div>
              <Badge className={statusColors[caseData.status] || ''}>
                {t(caseData.status as any)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Status Timeline */}
            <div className="rounded-lg bg-muted/50 p-4">
              <h4 className="mb-3 flex items-center gap-2 font-semibold">
                <FileText className="h-4 w-4" />
                {language === 'ar' ? 'تفاصيل البلاغ' : 'Case Details'}
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t('violationType')}
                  </span>
                  <span>{t(caseData.violation_type as any)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {language === 'ar' ? 'مستوى الخطورة' : 'Severity'}
                  </span>
                  <Badge variant="outline" className={severityColors[caseData.severity] || ''}>
                    {t(caseData.severity as any)}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Timestamps */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>
                {language === 'ar' ? 'تاريخ التقديم:' : 'Submitted:'} {formatDate(caseData.created_at)}
              </span>
            </div>
            {caseData.updated_at !== caseData.created_at && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>
                  {language === 'ar' ? 'آخر تحديث:' : 'Last updated:'} {formatDate(caseData.updated_at)}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
