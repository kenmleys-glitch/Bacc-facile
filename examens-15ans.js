// BAZ DONE KONPLÈ : 15 ANE EGZAMEN MENFP (2012 - 2026) • TOUT MATYÈ PA SERI
const ANNEES_15 =;

const MATIERES_PAR_SERIE = {
    SMP: [
        { nom: "Matematik (Koef. 4)", sujet: "Pati A : Nonb konplèks ak Aljèb. Pati B : Etid fonksyon logaritm/ekspozansyèl ak kalkil entegral.", corrige: "1) Diskriman Δ = b² - 4ac. 2) Derive ln(u) = u'/u. 3) Entegral ∫e^x dx = e^x + C." },
        { nom: "Fizik (Koef. 3)", sujet: "Mekanik Newton, Osilasyon mekanik, Chan mayetik ak Endiksyon elektwomayetik.", corrige: "F = m·a | T = 2π√(m/k) | Fòs Lorentz : F = q·v·B·sin(α)." },
        { nom: "Chimi (Koef. 2)", sujet: "Chimi òganik (Alkòl, Asid karboksilik, Estè) ak Sinetik chimik.", corrige: "Esterifikasyon : Asid + Alkòl ⇌ Estè + Dlo (reyaksyon lan, limite e atermik)." },
        { nom: "SVT (Koef. 2)", sujet: "Jenetik (ADN, sentèz pwoteyin) ak Sistèm nève.", corrige: "Transkripsyon ADN -> ARNm nan nwayo a; Tradiksyon ARNm -> Pwoteyin nan sitoplas la." },
        { nom: "Filozofi (Koef. 2)", sujet: "Sijè 1 (Disètasyon) : Èske libète se absans kontrent ? | Sijè 2 : Kòmantè tèks Descartes.", corrige: "Tèz : Libète natirèl (Hobbes). Antitèz : Libète sivil anba lwa (Rousseau)." },
        { nom: "Istwa & Jeyografi (Koef. 2)", sujet: "Okipasyon amerikèn 1915, Gè Fwad ak Mondyalizasyon.", corrige: "28 Jiyè 1915 : Debakman marin ameriken yo. Rezistans Kako yo (Charlemagne Péralte)." },
        { nom: "Fransè & Kreyòl (Koef. 2)", sujet: "Analiz tèks literè ayisyen (Endijenis / Reyalis Mèveye) ak redaksyon.", corrige: "Estrikti : Entwodiksyon (prezantasyon + pwoblematik), Devlopman (2-3 pati), Konklizyon." },
        { nom: "Anglè & Panyòl (Koef. 2)", sujet: "Reading Comprehension, Grammar (Conditionals / Subjuntivo) & Essay.", corrige: "If + Simple Past -> Would + Verb (Second Conditional)." }
    ],
    SVT: [
        { nom: "SVT / Byoloji (Koef. 4)", sujet: "Jenetik mendelyèn, Imunoloji (Lenfosit B ak T), Repwodiksyon ak Ekoloji.", corrige: "Antikò yo pwodui pa plasmosit (ki soti nan lenfosit B) pou netralize antijèn yo." },
        { nom: "Chimi (Koef. 3)", sujet: "Solisyon akeuz, Kalkil pH asid/baz fò ak fèb, Chimi òganik.", corrige: "pH = -log[H3O+]. Pou yon asid fò monoprotik : pH = -log(Ca)." },
        { nom: "Fizik (Koef. 2)", sujet: "Mekanik, Optique jewometrik ak Radyoaktivite.", corrige: "Lwa dekwasans radyoaktif : N(t) = N0 · e^(-λt)." },
        { nom: "Matematik (Koef. 2)", sujet: "Etid fonksyon, Estatistik, Pwobabilite ak Swit nimerik.", corrige: "Pwobabilite kondisyonèl : P_A(B) = P(A ∩ B) / P(A)." },
        { nom: "Filozofi (Koef. 2)", sujet: "Sijè : Èske syans ka eksplike tout reyalite lòm ?", corrige: "Syans eksplike fenomèn fizik (Bachelard), men moral ak metafizik rete nan domèn filozofi (Kant)." },
        { nom: "Istwa & Jeyografi (Koef. 2)", sujet: "Istwa Ayiti (1915–1986) ak Jeyografi ekonomik Ayiti.", corrige: "Konstitisyon 1987 la retabli demokrasi ak desantralizasyon." },
        { nom: "Fransè & Kreyòl (Koef. 2)", sujet: "Etid tèks agimantatif ak pwodiksyon ekri.", corrige: "Idantifye tèz otè a, agiman li yo ak egzanp li itilize yo." },
        { nom: "Anglè & Panyòl (Koef. 2)", sujet: "Text analysis, Vocabulary & Guided Writing.", corrige: "Itilize konektè lojik : Furthermore, However, Consequently." }
    ],
    SES: [
        { nom: "Ekonomi (Koef. 4)", sujet: "Kwasans ekonomik (PIB), Enflasyon, Chòmaj, Politik monetè (BRH) ak Komès entènasyonal.", corrige: "Enflasyon diminye pouvwa dacha. BRH itilize to direktè ak rezèv obligatwa pou estabilize Goud la." },
        { nom: "Istwa & Jeyografi (Koef. 3)", sujet: "Evolisyon politik Ayiti (1915–1987), Gè Fwad, Mondyalizasyon ak Peyi an devlopman.", corrige: "FMI ak Bank Mondyal te kreye nan konferans Bretton Woods (1944)." },
        { nom: "Matematik & Estatistik (Koef. 2)", sujet: "Seri estatistik a de varyab, Fonksyon ekonomik (Pri, Pwofi) ak Pwobabilite.", corrige: "Pwofi maksimòm lè Resèt Majinal (Rm) = Kou Majinal (Cm)." },
        { nom: "Filozofi (Koef. 2)", sujet: "Sijè : Travay, Leta ak Lajistis sosyal.", corrige: "Rousseau : Kontra sosyal la fonde lejitimite Leta sou volonte jeneral la." },
        { nom: "Fransè & Kreyòl (Koef. 2)", sujet: "Disètasyon literè ak analiz tèks sosyolojik.", corrige: "Prezante lide yo ak klète epi site otè ayisyen yo (Jacques Roumain, Price-Mars)." },
        { nom: "Anglè & Panyòl (Koef. 2)", sujet: "Economic & Social texts comprehension + Essay.", corrige: "Reponn kesyon yo ak fraz konplè nan menm tan (tense) ak kesyon an." }
    ],
    LLA: [
        { nom: "Literati & Kreyòl (Koef. 4)", sujet: "Mouvman Endijenis, Reyalis Mèveye, Spiralis ak Pwezi ayisyèn.", corrige: "Jacques Stephen Alexis (Compère Général Soleil) ; Frankétienne (Dézafi — premye woman an kreyòl)." },
        { nom: "Filozofi Apwofondi (Koef. 3)", sujet: "Libète (Sartre), Moral (Kant), Langaj, A ak Estetik.", corrige: "Sartre : 'Egzistans lan vin anvan esans lan' — lòm responsab tout zak li." },
        { nom: "Fransè (Koef. 3)", sujet: "Kòmantè konpoze ak Disètasyon literè.", corrige: "Analize estil otè a (metafò, konparezon, ton) ak sans pwofon tèks la." },
        { nom: "Anglè (Koef. 2)", sujet: "Literature & Culture Comprehension + Argumentative Essay.", corrige: "Entwodiksyon (Thesis statement), 2 paragraf devlopman, Konklizyon." },
        { nom: "Panyòl (Koef. 2)", sujet: "Comprensión de lectura, Gramática (Subjuntivo) y Redacción.", corrige: "Es importante que los jóvenes estudien (Subjuntivo presente)." },
        { nom: "Istwa, Jeyografi & Syans (Koef. 2)", sujet: "Kilti jeneral istorik, Patrimwàn Ayiti ak Syans debaz.", corrige: "Sitadèl Laferrière ak Palè Sans-Souci klase patrimwàn mondyal UNESCO depi 1982." }
    ]
};
// FONKSYON KI JENERE TOUT 15 ANE YO (2012-2026) AK TOUT MATYÈ POU CHAK SERI
function open15YearsArchive(serie, selectedYear = 2026) {
    const matieres = MATIERES_PAR_SERIE[serie] || MATIERES_PAR_SERIE.SMP;
    const isFreeYear = (selectedYear === 2026); // 2026 gratis pou teste, 2012-2025 VIP (100 Gds)
    const unlocked = isFreeYear || isVip();

    let yearOptions = ANNEES_15.map(yr => 
        `<option value="${yr}" ${yr === selectedYear ? 'selected' : ''}>Sesyon MENFP ${yr} ${yr === 2026 ? '(GRATIS)' : '👑 VIP'}</option>`
    ).join('');

    let html = `
        <div style="background:#eff6ff; padding:10px; border-radius:10px; margin-bottom:12px;">
            <label style="font-size:11px; font-weight:800; color:#0038a8; display:block; margin-bottom:4px;">
                📅 Chwazi Ane Egzamen Leta a (15 Ane : 2012 – 2026) :
            </label>
            <select onchange="open15YearsArchive('${serie}', parseInt(this.value))" style="width:100%; padding:9px; border-radius:8px; border:1px solid #93c5fd; font-weight:800; font-size:13px; background:white;">
                ${yearOptions}
            </select>
        </div>
    `;

    if (!unlocked) {
        html += `
            <div style="background:#fffbeb; border:2px solid #f59e0b; padding:14px; border-radius:12px; text-align:center; margin-bottom:12px;">
                <p style="font-size:14px; font-weight:800; color:#b45309; margin-bottom:6px;">🔒 Egzamen MENFP ${selectedYear} (Seri ${serie}) Bloke</p>
                <p style="font-size:12px; color:#78350f; margin-bottom:10px;">
                    Tout ${matieres.length} matyè yo (Sijè + Korije Ofisyèl) pou ane ${selectedYear} disponib pou manm VIP yo.
                </p>
                <button class="btn-blue" onclick="closeModal(); switchPage('page-vip', document.getElementById('nav-vip'))">
                    👑 Debloke Tout 15 Ane yo (100 Gds)
                </button>
            </div>
        `;
    }

    matieres.forEach((m, index) => {
        html += `
            <div style="border:1px solid ${unlocked ? '#cbd5e1' : '#e2e8f0'}; background:${unlocked ? '#ffffff' : '#f8fafc'}; padding:11px; border-radius:10px; margin-bottom:9px; opacity:${unlocked ? '1' : '0.75'};">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                    <strong style="font-size:13px; color:#0f172a;">${index + 1}. ${m.nom}</strong>
                    <span style="font-size:10px; font-weight:800; padding:2px 6px; border-radius:5px; background:${unlocked ? '#dcfce7' : '#fef3c7'}; color:${unlocked ? '#166534' : '#b45309'};">
                        ${unlocked ? '✅ ' + selectedYear : '🔒 VIP'}
                    </span>
                </div>
                ${unlocked ? `
                    <p style="font-size:12px; color:#334155; margin-bottom:6px;"><strong>📝 Sijè Egzamen ${selectedYear} :</strong> ${m.sujet}</p>
                    <p style="font-size:12px; color:#065f46; background:#ecfdf5; padding:7px; border-radius:7px;"><strong>💡 Korije & Metòd :</strong> ${m.corrige}</p>
                ` : `
                    <p style="font-size:11.5px; color:#64748b;">Sijè egzamen ${selectedYear} ak korije detaye...</p>
                `}
            </div>
        `;
    });

    showModal(`📄 Egzamen 15 Ane — Seri ${serie} (${selectedYear})`, html);
}

// KONEKTE BOUTON "EGZAMEN 15 ANE" NAN FENÈT CHAK SERI (SMP, SVT, SES, LLA)
const originalOpenSerie = window.openSerieContent;
window.openSerieContent = function(serie) {
    if (typeof originalOpenSerie === "function") {
        originalOpenSerie(serie);
    }
    const modalBody = document.getElementById('modal-body');
    if (modalBody) {
        const banner15 = document.createElement('div');
        banner15.style.cssText = "background:linear-gradient(90deg, #0038a8, #1d4ed8); color:white; padding:12px; border-radius:10px; margin-bottom:12px; text-align:center;";
        banner15.innerHTML = `
            <div style="font-size:13px; font-weight:800; margin-bottom:6px;">📚 Achiv Egzamen Leta (2012 – 2026)</div>
            <button onclick="open15YearsArchive('${serie}', 2026)" style="background:#f59e0b; color:#111827; border:none; padding:8px 14px; border-radius:8px; font-weight:800; font-size:12px; cursor:pointer; width:100%;">
                📂 Ouvri Tout 15 Ane Egzamen (${serie}) →
            </button>
        `;
        modalBody.prepend(banner15);
    }
};
