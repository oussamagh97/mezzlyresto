"use client";

import { useState } from "react";

export default function LanguageSwitch(){
  const [lang,setLang] = useState<"EN"|"FR">("EN");
  return (
    <button onClick={()=>setLang(lang==="EN"?"FR":"EN")} className="text-xs uppercase tracking-widest border border-white/10 rounded-xl px-3 py-2">
      {lang}
    </button>
  );
}
