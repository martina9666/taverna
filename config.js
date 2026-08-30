// ════════════════════════════════════════════════════════════════════
//  Le uniche due righe da compilare in tutto il progetto.
//  Supabase → Project Settings → API
//
//    URL  = il campo "Project URL"
//    KEY  = la chiave pubblica: "anon public" (comincia con eyJ)
//           oppure "Publishable key" (comincia con sb_publishable_)
//
//  NON mettere qui la chiave service_role / secret: quella scavalca
//  ogni regola di accesso e non deve mai finire nel browser.
//
//  Lasciandole vuote, il tavolo parte in modalità dimostrativa.
// ════════════════════════════════════════════════════════════════════

export const SUPABASE_URL = "https://lhgnpploytfsmhnzhpbu.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_DX8uA9atTLlltfsd1skxnA_Ie8ChXK9";

// Indirizzo che finisce dentro il QR code sulla TV.
// Va bene così com'è: usa lo stesso dominio da cui è aperta la pagina.
export const JOIN_BASE = location.origin + "/phone.html";
