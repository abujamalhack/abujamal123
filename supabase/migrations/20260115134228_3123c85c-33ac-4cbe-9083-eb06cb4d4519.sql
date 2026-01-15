-- Create enums for roles and statuses
CREATE TYPE user_role AS ENUM ('admin', 'intake', 'analyst', 'reporter', 'viewer');
CREATE TYPE case_status AS ENUM ('new', 'under_analysis', 'evidence_collected', 'network_linked', 'report_submitted', 'closed', 'escalated');
CREATE TYPE violation_type AS ENUM ('privacy_violation', 'non_consensual_media', 'blackmail', 'hate_speech', 'terrorism_support', 'other');
CREATE TYPE severity_level AS ENUM ('low', 'medium', 'high', 'critical');

-- Create profiles table for team members
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  role user_role NOT NULL DEFAULT 'viewer',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create cases table
CREATE TABLE public.cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_number TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  violation_type violation_type NOT NULL,
  status case_status DEFAULT 'new',
  severity severity_level DEFAULT 'medium',
  reporter_contact TEXT,
  reporter_email TEXT,
  platform_url TEXT,
  accused_account_url TEXT,
  assigned_to UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create evidence table (immutable)
CREATE TABLE public.evidence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
  file_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  sha256_hash TEXT NOT NULL,
  description TEXT,
  uploaded_by UUID REFERENCES public.profiles(id),
  uploaded_at TIMESTAMPTZ DEFAULT now()
);

-- Create case_notes table for internal communication
CREATE TABLE public.case_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id UUID NOT NULL REFERENCES public.cases(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create audit_logs table (append-only)
CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name TEXT NOT NULL,
  record_id UUID NOT NULL,
  action TEXT NOT NULL,
  performed_by UUID REFERENCES public.profiles(id),
  old_data JSONB,
  new_data JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create function to generate unique case numbers
CREATE OR REPLACE FUNCTION generate_case_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.case_number := 'DJ-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for case number generation
CREATE TRIGGER set_case_number
BEFORE INSERT ON public.cases
FOR EACH ROW
WHEN (NEW.case_number IS NULL)
EXECUTE FUNCTION generate_case_number();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_cases_updated_at BEFORE UPDATE ON public.cases FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_case_notes_updated_at BEFORE UPDATE ON public.case_notes FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Create helper function to get current user's role
CREATE OR REPLACE FUNCTION get_my_role()
RETURNS user_role AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Create helper function to check if user has required role
CREATE OR REPLACE FUNCTION has_role(required_roles user_role[])
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE id = auth.uid() 
    AND role = ANY(required_roles)
    AND is_active = true
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Create function to auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    'viewer'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Create function to log audit events
CREATE OR REPLACE FUNCTION log_audit_event()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.audit_logs (table_name, record_id, action, performed_by, new_data)
    VALUES (TG_TABLE_NAME, NEW.id, 'INSERT', auth.uid(), to_jsonb(NEW));
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO public.audit_logs (table_name, record_id, action, performed_by, old_data, new_data)
    VALUES (TG_TABLE_NAME, NEW.id, 'UPDATE', auth.uid(), to_jsonb(OLD), to_jsonb(NEW));
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO public.audit_logs (table_name, record_id, action, performed_by, old_data)
    VALUES (TG_TABLE_NAME, OLD.id, 'DELETE', auth.uid(), to_jsonb(OLD));
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create audit triggers
CREATE TRIGGER audit_cases AFTER INSERT OR UPDATE OR DELETE ON public.cases FOR EACH ROW EXECUTE FUNCTION log_audit_event();
CREATE TRIGGER audit_evidence AFTER INSERT OR DELETE ON public.evidence FOR EACH ROW EXECUTE FUNCTION log_audit_event();
CREATE TRIGGER audit_case_notes AFTER INSERT OR UPDATE OR DELETE ON public.case_notes FOR EACH ROW EXECUTE FUNCTION log_audit_event();

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Team members can view all profiles" ON public.profiles FOR SELECT USING (has_role(ARRAY['admin', 'intake', 'analyst', 'reporter', 'viewer']::user_role[]));
CREATE POLICY "Admin can update profiles" ON public.profiles FOR UPDATE USING (has_role(ARRAY['admin']::user_role[]));

-- RLS Policies for cases
CREATE POLICY "Anyone can submit a case" ON public.cases FOR INSERT WITH CHECK (true);
CREATE POLICY "Team members can view cases" ON public.cases FOR SELECT USING (has_role(ARRAY['admin', 'intake', 'analyst', 'reporter', 'viewer']::user_role[]));
CREATE POLICY "Admin, Intake, Analyst can update cases" ON public.cases FOR UPDATE USING (has_role(ARRAY['admin', 'intake', 'analyst']::user_role[]));
CREATE POLICY "Admin can delete cases" ON public.cases FOR DELETE USING (has_role(ARRAY['admin']::user_role[]));

-- RLS Policies for evidence
CREATE POLICY "Team members can view evidence" ON public.evidence FOR SELECT USING (has_role(ARRAY['admin', 'intake', 'analyst', 'reporter', 'viewer']::user_role[]));
CREATE POLICY "Admin, Analyst can upload evidence" ON public.evidence FOR INSERT WITH CHECK (has_role(ARRAY['admin', 'analyst']::user_role[]));
CREATE POLICY "Admin, Analyst can delete evidence" ON public.evidence FOR DELETE USING (has_role(ARRAY['admin', 'analyst']::user_role[]));

-- RLS Policies for case_notes
CREATE POLICY "Team members can view notes" ON public.case_notes FOR SELECT USING (has_role(ARRAY['admin', 'intake', 'analyst', 'reporter', 'viewer']::user_role[]));
CREATE POLICY "Team members can add notes" ON public.case_notes FOR INSERT WITH CHECK (has_role(ARRAY['admin', 'intake', 'analyst', 'reporter']::user_role[]));
CREATE POLICY "Author can update own notes" ON public.case_notes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Author can delete own notes" ON public.case_notes FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for audit_logs (read-only for team, insert by system)
CREATE POLICY "Team members can view audit logs" ON public.audit_logs FOR SELECT USING (has_role(ARRAY['admin', 'intake', 'analyst', 'reporter', 'viewer']::user_role[]));

-- Create storage bucket for evidence files
INSERT INTO storage.buckets (id, name, public) VALUES ('evidence', 'evidence', false);

-- Storage policies for evidence bucket
CREATE POLICY "Team can view evidence files" ON storage.objects FOR SELECT USING (bucket_id = 'evidence' AND has_role(ARRAY['admin', 'intake', 'analyst', 'reporter', 'viewer']::user_role[]));
CREATE POLICY "Admin, Analyst can upload evidence files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'evidence' AND has_role(ARRAY['admin', 'analyst']::user_role[]));
CREATE POLICY "Admin, Analyst can delete evidence files" ON storage.objects FOR DELETE USING (bucket_id = 'evidence' AND has_role(ARRAY['admin', 'analyst']::user_role[]));

-- Create index for faster queries
CREATE INDEX idx_cases_status ON public.cases(status);
CREATE INDEX idx_cases_case_number ON public.cases(case_number);
CREATE INDEX idx_cases_created_at ON public.cases(created_at DESC);
CREATE INDEX idx_evidence_case_id ON public.evidence(case_id);
CREATE INDEX idx_case_notes_case_id ON public.case_notes(case_id);
CREATE INDEX idx_audit_logs_table_record ON public.audit_logs(table_name, record_id);
CREATE INDEX idx_audit_logs_created_at ON public.audit_logs(created_at DESC);