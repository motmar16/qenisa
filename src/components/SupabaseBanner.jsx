import { isSupabaseConfigured } from '../lib/supabase';
import './SupabaseBanner.css';

export default function SupabaseBanner() {
  if (isSupabaseConfigured) return null;

  return (
    <div className="supabase-banner">
      <strong>Supabase nu e configurat.</strong>
      {' '}Copiază <code>.env.example</code> în <code>.env</code> și completează cheile.
      Vezi <code>DEPLOY-SUPABASE.md</code>.
    </div>
  );
}
