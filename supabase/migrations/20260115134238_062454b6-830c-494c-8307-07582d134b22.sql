-- Fix function search paths for security
ALTER FUNCTION generate_case_number() SET search_path = public;
ALTER FUNCTION update_updated_at() SET search_path = public;
ALTER FUNCTION get_my_role() SET search_path = public;
ALTER FUNCTION has_role(user_role[]) SET search_path = public;
ALTER FUNCTION handle_new_user() SET search_path = public;
ALTER FUNCTION log_audit_event() SET search_path = public;