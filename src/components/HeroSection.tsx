import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, FileText, Search, Users, ArrowLeft, ArrowRight } from 'lucide-react';

export function HeroSection() {
  const { t, dir, language } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Shield,
      title: t('feature1Title'),
      description: t('feature1Desc'),
    },
    {
      icon: FileText,
      title: t('feature2Title'),
      description: t('feature2Desc'),
    },
    {
      icon: Search,
      title: t('feature3Title'),
      description: t('feature3Desc'),
    },
    {
      icon: Users,
      title: t('feature4Title'),
      description: t('feature4Desc'),
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      {/* Hero Content */}
      <div className="relative container py-20 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 text-sm backdrop-blur">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">DJ-DJS</span>
          </div>

          {/* Title */}
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {t('heroTitle')}
          </h1>

          {/* Subtitle */}
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            {t('heroSubtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild className="gap-2">
              <Link to="/report">
                {t('getStarted')}
                <Arrow className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/track">{t('trackCase')}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-y border-border bg-muted/30">
        <div className="container py-12">
          <div className="grid gap-8 text-center md:grid-cols-3">
            <div>
              <div className="text-4xl font-bold text-primary">24/7</div>
              <div className="mt-1 text-sm text-muted-foreground">
                {language === 'ar' ? 'متاح على مدار الساعة' : 'Available 24/7'}
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">100%</div>
              <div className="mt-1 text-sm text-muted-foreground">
                {language === 'ar' ? 'سري وآمن' : 'Confidential & Secure'}
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">SHA256</div>
              <div className="mt-1 text-sm text-muted-foreground">
                {language === 'ar' ? 'توثيق رقمي موثق' : 'Verified Digital Evidence'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
