// CVShare — Supabase Database & Storage Service Layer
import { supabase } from './supabaseClient';

// ─── ADMIN AUTH ────────────────────────────────────────────────────────────────

export async function adminSignIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function adminSignOut() {
  await supabase.auth.signOut();
}

export async function getAdminSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

// ─── ADMIN SETTINGS ────────────────────────────────────────────────────────────

export async function getAdminSettings() {
  const { data, error } = await supabase
    .from('admin_settings')
    .select('key, value');
  if (error) {
    console.error('Failed to load admin settings:', error.message);
    return {};
  }
  // Convert array of {key, value} rows into a plain object
  return Object.fromEntries((data || []).map(row => [row.key, row.value]));
}

export async function saveAdminSetting(key, value) {
  const { error } = await supabase
    .from('admin_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) console.error(`Failed to save setting "${key}":`, error.message);
}

export async function saveAdminSettings(settingsObj) {
  const rows = Object.entries(settingsObj).map(([key, value]) => ({
    key,
    value: typeof value === 'object' ? JSON.stringify(value) : String(value ?? ''),
    updated_at: new Date().toISOString()
  }));
  const { error } = await supabase
    .from('admin_settings')
    .upsert(rows, { onConflict: 'key' });
  if (error) console.error('Failed to save admin settings:', error.message);
}

// ─── QR CODE STORAGE ───────────────────────────────────────────────────────────

export async function uploadQRCode(base64DataUrl) {
  // Convert base64 data URL to Blob
  const res = await fetch(base64DataUrl);
  const blob = await res.blob();
  const ext = blob.type === 'image/png' ? 'png' : 'jpg';
  const path = `qr-codes/donation-qr.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('cvshare-assets')
    .upload(path, blob, { upsert: true, contentType: blob.type });

  if (uploadError) {
    console.error('QR upload failed:', uploadError.message);
    return null;
  }

  const { data: { publicUrl } } = supabase.storage
    .from('cvshare-assets')
    .getPublicUrl(path);

  return publicUrl;
}

export async function getQRCodeUrl() {
  const { data: { publicUrl } } = supabase.storage
    .from('cvshare-assets')
    .getPublicUrl('qr-codes/donation-qr.png');
  return publicUrl;
}

// ─── CV STORAGE ────────────────────────────────────────────────────────────────

export async function saveCv(sessionId, cvData, templateId = 'ats-friendly') {
  const { error } = await supabase
    .from('cvs')
    .upsert(
      {
        session_id: sessionId,
        cv_data: cvData,
        template_id: templateId,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'session_id' }
    );
  if (error) console.error('CV save failed:', error.message);
}

export async function loadLatestCv(sessionId) {
  const { data, error } = await supabase
    .from('cvs')
    .select('cv_data, template_id')
    .eq('session_id', sessionId)
    .maybeSingle();
  if (error) {
    console.error('CV load failed:', error.message);
    return null;
  }
  return data;
}

// ─── CUSTOM TEMPLATES ──────────────────────────────────────────────────────────

export async function getCustomTemplates() {
  const { data, error } = await supabase
    .from('custom_templates')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Failed to load custom templates:', error.message);
    return [];
  }
  return (data || []).map(row => ({
    id: row.id,
    name: row.name,
    category: row.category || 'Custom',
    description: row.description || '',
    atsCompatibility: row.ats_compatibility || 90,
    accentColor: row.accent_color || '#6366f1',
    badge: row.badge || 'Custom',
    recommendedFor: row.recommended_for || '',
    previewImageUrl: row.preview_image_url || null,
  }));
}

export async function saveCustomTemplate(tpl) {
  const { error } = await supabase
    .from('custom_templates')
    .upsert({
      id: tpl.id,
      name: tpl.name,
      category: tpl.category,
      description: tpl.description,
      ats_compatibility: tpl.atsCompatibility,
      accent_color: tpl.accentColor,
      badge: tpl.badge,
      recommended_for: tpl.recommendedFor,
      preview_image_url: tpl.previewImageUrl || null,
    }, { onConflict: 'id' });
  if (error) console.error('Template save failed:', error.message);
}

export async function deleteCustomTemplate(id) {
  const { error } = await supabase
    .from('custom_templates')
    .delete()
    .eq('id', id);
  if (error) console.error('Template delete failed:', error.message);
}
