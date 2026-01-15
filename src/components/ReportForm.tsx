import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Shield, Upload, AlertTriangle, CheckCircle2 } from 'lucide-react';

type ViolationType = 'privacy_violation' | 'non_consensual_media' | 'blackmail' | 'hate_speech' | 'terrorism_support' | 'other';

export function ReportForm() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [submittedCaseNumber, setSubmittedCaseNumber] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    violation_type: '' as ViolationType | '',
    platform_url: '',
    accused_account_url: '',
    reporter_contact: '',
    reporter_email: '',
  });

  const violationTypes: { value: ViolationType; label: string }[] = [
    { value: 'privacy_violation', label: t('privacy_violation') },
    { value: 'non_consensual_media', label: t('non_consensual_media') },
    { value: 'blackmail', label: t('blackmail') },
    { value: 'hate_speech', label: t('hate_speech') },
    { value: 'terrorism_support', label: t('terrorism_support') },
    { value: 'other', label: t('other') },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.violation_type) {
      toast({
        variant: 'destructive',
        title: t('error'),
        description: language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields',
      });
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('cases')
        .insert([{
          title: formData.title,
          description: formData.description,
          violation_type: formData.violation_type as ViolationType,
          platform_url: formData.platform_url || null,
          accused_account_url: formData.accused_account_url || null,
          reporter_contact: formData.reporter_contact || null,
          reporter_email: formData.reporter_email || null,
        }])
        .select('case_number')
        .single();

      if (error) throw error;

      setSubmittedCaseNumber(data.case_number);
      
      toast({
        title: t('reportSubmitted'),
        description: `${t('caseNumberIs')}: ${data.case_number}`,
      });

    } catch (error: any) {
      console.error('Error submitting report:', error);
      toast({
        variant: 'destructive',
        title: t('error'),
        description: t('errorSubmitting'),
      });
    } finally {
      setLoading(false);
    }
  };

  if (submittedCaseNumber) {
    return (
      <Card className="mx-auto max-w-lg">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">
              {t('reportSubmitted')}
            </h2>
            <p className="mb-4 text-muted-foreground">{t('caseNumberIs')}</p>
            <div className="mb-6 rounded-lg bg-primary/10 p-4">
              <p className="font-mono text-2xl font-bold text-primary" dir="ltr">
                {submittedCaseNumber}
              </p>
            </div>
            <p className="mb-6 text-sm text-muted-foreground">{t('saveNumber')}</p>
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Button onClick={() => navigate('/track')} variant="default">
                {t('trackCase')}
              </Button>
              <Button onClick={() => {
                setSubmittedCaseNumber(null);
                setFormData({
                  title: '',
                  description: '',
                  violation_type: '',
                  platform_url: '',
                  accused_account_url: '',
                  reporter_contact: '',
                  reporter_email: '',
                });
              }} variant="outline">
                {language === 'ar' ? 'تقديم بلاغ آخر' : 'Submit Another Report'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Shield className="h-7 w-7 text-primary" />
        </div>
        <CardTitle className="text-2xl">{t('reportTitle')}</CardTitle>
        <CardDescription>{t('reportSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">
              {t('caseTitle')} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder={t('caseTitlePlaceholder')}
              required
            />
          </div>

          {/* Violation Type */}
          <div className="space-y-2">
            <Label>
              {t('violationType')} <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.violation_type}
              onValueChange={(value: ViolationType) => setFormData({ ...formData, violation_type: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder={language === 'ar' ? 'اختر نوع الانتهاك' : 'Select violation type'} />
              </SelectTrigger>
              <SelectContent>
                {violationTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">
              {t('description')} <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder={t('descriptionPlaceholder')}
              rows={5}
              required
            />
          </div>

          {/* Platform URL */}
          <div className="space-y-2">
            <Label htmlFor="platform_url">{t('platformUrl')}</Label>
            <Input
              id="platform_url"
              type="url"
              value={formData.platform_url}
              onChange={(e) => setFormData({ ...formData, platform_url: e.target.value })}
              placeholder={t('platformUrlPlaceholder')}
              dir="ltr"
            />
          </div>

          {/* Accused Account URL */}
          <div className="space-y-2">
            <Label htmlFor="accused_account_url">{t('accusedAccountUrl')}</Label>
            <Input
              id="accused_account_url"
              type="url"
              value={formData.accused_account_url}
              onChange={(e) => setFormData({ ...formData, accused_account_url: e.target.value })}
              placeholder={t('accusedAccountUrlPlaceholder')}
              dir="ltr"
            />
          </div>

          {/* Contact Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="reporter_email">{t('reporterEmail')}</Label>
              <Input
                id="reporter_email"
                type="email"
                value={formData.reporter_email}
                onChange={(e) => setFormData({ ...formData, reporter_email: e.target.value })}
                placeholder={t('reporterEmailPlaceholder')}
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reporter_contact">{t('reporterContact')}</Label>
              <Input
                id="reporter_contact"
                value={formData.reporter_contact}
                onChange={(e) => setFormData({ ...formData, reporter_contact: e.target.value })}
                placeholder={t('reporterContactPlaceholder')}
              />
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
            <p className="text-sm text-muted-foreground">
              {language === 'ar'
                ? 'جميع المعلومات المقدمة سرية ولن تُستخدم إلا لأغراض التحقيق. يمكنك تقديم البلاغ بشكل مجهول.'
                : 'All information provided is confidential and will only be used for investigation purposes. You can submit anonymously.'}
            </p>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? t('submitting') : t('submit')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
