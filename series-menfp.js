const PROGRAMME_MENFP = {
    SMP: {
        titre: "Seri SMP (Syans Matematik & Fizik)",
        matieres: [
            { nom: "Matematik (Koef. 4)", type: "VIP", resume: "Nonb konplèks, Entegral, Ekwasyon diferansyèl, Fonksyon ln ak exp.", exam15: "Egzamen MENFP SMP 2011–2026: Pwoblèm analiz, jewometri nan lespas + Korije." },
            { nom: "Fizik (Koef. 3)", type: "VIP", resume: "Mekanik Newton, Elektwomayetik, Osilasyon mekanik ak elektrik.", exam15: "Egzamen MENFP SMP 2011–2026: Lwa Faraday, mouvman pwojektil + Korije." },
            { nom: "Filozofi (Tronk Komen)", type: "GRATIS", resume: "Konsyans (Descartes), Enkonsyan (Freud), Leta ak Libète.", exam15: "Sijè disètasyon ak kòmantè tèks MENFP 2011–2026." }
        ]
    },
    SVT: {
        titre: "Seri SVT (Syans Lavi & Latè)",
        matieres: [
            { nom: "SVT / Byoloji (Koef. 4)", type: "VIP", resume: "Jenetik (ADN, ARN, Sentèz pwoteyin), Imunoloji, Sistèm nève ak repwodiksyon.", exam15: "Egzamen MENFP SVT 2011–2026: Kwazman Mendel, etid dokiman + Korije." },
            { nom: "Chimi (Koef. 3)", type: "VIP", resume: "Chimi òganik (Alkòl, Asid, Estè), Sinetik chimik ak Asid-Baz (pH).", exam15: "Egzamen MENFP SVT 2011–2026: Kalkil konsantrasyon ak pH + Korije." },
            { nom: "Filozofi (Tronk Komen)", type: "GRATIS", resume: "Konsyans (Descartes), Enkonsyan (Freud), Leta ak Libète.", exam15: "Sijè disètasyon ak kòmantè tèks MENFP 2011–2026." }
        ]
    },
    SES: {
        titre: "Seri SES (Syans Ekonomik & Sosyal)",
        matieres: [
            { nom: "Ekonomi (Koef. 4)", type: "VIP", resume: "Kwasans ekonomik (PIB), Enflasyon, Chòmaj, Politik monetè (BRH) ak Komès entènasyonal.", exam15: "Egzamen MENFP SES 2011–2026: Disètasyon ekonomik ak etid dokiman + Korije." },
            { nom: "Istwa & Jeyografi (Koef. 3)", type: "VIP", resume: "Okipasyon amerikèn 1915, Gè Fwad, Mondyalizasyon ak Ekonomi Ayiti.", exam15: "Egzamen MENFP SES 2011–2026: Kòmantè kat ak tèks istorik + Korije." },
            { nom: "Filozofi (Tronk Komen)", type: "GRATIS", resume: "Konsyans (Descartes), Leta (Rousseau), Lajistis ak Travay.", exam15: "Sijè disètasyon ak kòmantè tèks MENFP 2011–2026." }
        ]
    },
    LLA: {
        titre: "Seri LLA (Lèt, Lang & A)",
        matieres: [
            { nom: "Literati & Kreyòl (Koef. 4)", type: "VIP", resume: "Endijenis (Jean Price-Mars), Reyalis Mèveye (J.S. Alexis), Jacques Roumain, Frankétienne.", exam15: "Egzamen MENFP LLA 2011–2026: Analiz tèks literè ak redaksyon + Korije." },
            { nom: "Filozofi Apwofondi (Koef. 3)", type: "VIP", resume: "Ekzistansyalis (Sartre), Moral (Kant), Estetik ak Langaj.", exam15: "Egzamen MENFP LLA 2011–2026: Disètasyon filozofik + Korije." },
            { nom: "Anglè & Panyòl (Gratis)", type: "GRATIS", resume: "Konpreyansyon tèks, Gramè ak Redaksyon agimantatif pou Bac.", exam15: "Egzamen Lang Vivan MENFP 2011–2026 + Korije." }
        ]
    }
};

// Ranplase fonksyon bouton wouj yo (SMP, SVT, SES, LLA) pou montre pwogram konplè chak seri
window.openSerieContent = function(serie) {
    const data = PROGRAMME_MENFP[serie];
    let html = `<div style="background:#eff6ff; padding:8px; border-radius:8px; margin-bottom:10px; font-size:12px;">
                    🏛️ <strong>${data.titre}</strong><br>
                    <a href="https://menfp.gouv.ht" target="_blank" style="color:#0038a8; font-weight:800;">Pòtay Ofisyèl MENFP ↗</a>
                </div>`;

    data.matieres.forEach(m => {
        const isFree = m.type === "GRATIS";
        const unlocked = isFree || isVip();

        html += `<div style="border:1px solid ${unlocked ? '#cbd5e1' : '#f59e0b'}; background:${unlocked ? '#ffffff' : '#fffbeb'}; padding:10px; border-radius:10px; margin-bottom:10px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                        <strong style="font-size:13.5px; color:#0f172a;">${m.nom}</strong>
                        <span style="background:${isFree ? '#dcfce7' : (unlocked ? '#dbeafe' : '#fef3c7')}; color:${isFree ? '#166534' : (unlocked ? '#1e40af' : '#b45309')}; font-size:10px; padding:2px 7px; border-radius:6px; font-weight:800;">
                            ${isFree ? 'GRATIS' : (unlocked ? '✅ VIP' : '🔒 VIP')}
                        </span>
                    </div>`;

        if (unlocked) {
            html += `<p style="font-size:12px; color:#334155; margin-bottom:6px;"><strong>📖 Rezime :</strong> ${m.resume}</p>
                     <p style="font-size:12px; color:#047857; background:#ecfdf5; padding:6px; border-radius:6px;"><strong>📄 Egzamen 15 Ane :</strong> ${m.exam15}</p>`;
        } else {
            html += `<p style="font-size:12px; color:#92400e; margin-bottom:8px;">Rezime chapit yo ak 15 ane egzamen MENFP bloke.</p>
                     <button class="btn-blue" style="padding:8px; font-size:12px;" onclick="closeModal(); switchPage('page-vip', document.getElementById('nav-vip'))">Debloke ak Abònman VIP (100 Gds)</button>`;
        }
        html += `</div>`;
    });

    showModal("🎓 " + data.titre, html);
};
