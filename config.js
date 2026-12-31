const SUPABASE_URL = "https://" + "yxdthxzibexgsmbhvxgh" + ".supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_efGqNaeDvU-O_bcbojtW8A_Ld2Mn4an";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const GRADE_HORARIOS = [
  "08:00", "09:00", "10:00", "11:00",
  "13:30", "14:30", "15:30", "16:30", "17:30", "18:30"
];

function formatarMoeda(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
