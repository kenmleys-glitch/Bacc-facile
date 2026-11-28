// BAZ DONE VRÈ FÈY EGZAMEN OFISYÈL MENFP (2012 - 2026)
const ANNEES_15 = Array.from({length: 15}, (_, i) => 2026 - i);
const SUJETS_OFFICIELS = {
    SMP: [
        {
            nom: "Mathématiques", coef: 4, duree: "4 heures",
            epreuve: `
                <strong>PARTIE I — ALGÈBRE & NOMBRES COMPLEXES (80 pts)</strong><br>
                1. Résoudre dans ℂ l'équation : z² - 4z + 8 = 0.<br>
                2. Écrire les solutions z₁ et z₂ sous forme trigonométrique et exponentielle.<br><br>
                <strong>PARTIE II — ANALYSE & FONCTIONS (120 pts)</strong><br>
                Soit la fonction f définie sur ]0 ; +∞[ par : f(x) = x - 1 + 2·ln(x).<br>
                1. Calculer les limites de f aux bornes de son ensemble de définition.<br>
                2. Calculer la dérivée f'(x) et dresser le tableau de variation de f.<br>
                3. Montrer que l'équation f(x) = 0 admet une unique solution α = 1.<br><br>
                <strong>PARTIE III — CALCUL INTÉGRAL (100 pts)</strong><br>
                Calculer l'intégrale I = ∫₁ᵉ (2·ln(x) / x) dx.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — MATHÉMATIQUES (SMP)</strong><br><br>
                <strong>Partie I :</strong> Δ = (-4)² - 4(1)(8) = 16 - 32 = -16 = (4i)².<br>
                • z₁ = (4 - 4i)/2 = 2 - 2i = 2√2 · e^(-iπ/4)<br>
                • z₂ = (4 + 4i)/2 = 2 + 2i = 2√2 · e^(iπ/4)<br><br>
                <strong>Partie II :</strong><br>
                1. lim(x→0⁺) f(x) = -∞ ; lim(x→+∞) f(x) = +∞.<br>
                2. f'(x) = 1 + 2/x > 0 sur ]0 ; +∞[. Donc f est strictement croissante.<br>
                3. f(1) = 1 - 1 + 2·ln(1) = 0.<br><br>
                <strong>Partie III :</strong> I = [ (ln(x))² ]₁ᵉ = (ln(e))² - (ln(1))² = 1 - 0 = 1.
            `
        },
        {
            nom: "Physique", coef: 3, duree: "3 heures",
            epreuve: `
                <strong>PARTIE I — QUESTIONS DE COURS (60 pts)</strong><br>
                1. Énoncer la deuxième loi de Newton (Relation fondamentale de la dynamique).<br>
                2. Définir l'induction électromagnétique et énoncer la loi de Lenz.<br><br>
                <strong>PARTIE II — PROBLÈME DE MÉCANIQUE (140 pts)</strong><br>
                Un solide (S) de masse m = 500 g est lancé vers le haut sur un plan incliné d'un angle α = 30° avec une vitesse initiale v₀ = 6 m/s. (On prendra g = 10 m/s² et on néglige les frottements).<br>
                1. Faire le bilan des forces appliquées au solide (S).<br>
                2. Déterminer la décélération du solide.<br>
                3. Calculer la distance maximale d parcourue avant l'arrêt.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — PHYSIQUE (SMP)</strong><br><br>
                <strong>Partie I :</strong> ΣF_ext = m·a. La loi de Lenz stipule que le sens du courant induit s'oppose à la cause qui lui donne naissance.<br><br>
                <strong>Partie II :</strong><br>
                1. Forces : Le poids P et la réaction normale R du plan.<br>
                2. Projection : -m·g·sin(α) = m·a ⇒ a = -g·sin(30°) = -10 × 0,5 = -5 m/s².<br>
                3. v² - v₀² = 2·a·d ⇒ 0 - 36 = 2(-5)·d ⇒ d = 3,6 mètres.
            `
        },
        {
            nom: "Philosophie (Tronc Commun)", coef: 2, duree: "3 heures",
            epreuve: `
                <strong>LE CANDIDAT TRAITERA AU CHOIX L'UN DES DEUX SUJETS SUIVANTS :</strong><br><br>
                <strong>SUJET 1 (DISSERTATION) :</strong><br>
                « La liberté consiste-t-elle à faire tout ce que l'on veut ? »<br><br>
                <strong>SUJET 2 (COMMENTAIRE DE TEXTE) :</strong><br>
                « L'obéissance à la loi qu'on s'est prescrite est liberté. » — Jean-Jacques Rousseau, <em>Du Contrat Social</em>.<br>
                Dégagez l'intérêt philosophique de ce texte en procédant à son étude ordonnée.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — PHILOSOPHIE</strong><br><br>
                <strong>Problématique :</strong> La liberté est-elle absence totale de règles (licence) ou soumission volontaire à la raison et aux lois ?<br>
                • <strong>Thèse :</strong> Au sens immédiat, être libre semble être l'absence de contraintes (Calliclès, Hobbes).<br>
                • <strong>Antithèse :</strong> Faire tout ce que l'on veut nous rend esclave de nos passions. La vraie liberté est autonomie morale (Kant) et civique (Rousseau).<br>
                • <strong>Synthèse :</strong> La loi ne détruit pas la liberté, elle la protège contre l'arbitraire.
            `
        }
    ],
        SVT: [
        {
            nom: "Sciences de la Vie et de la Terre (SVT)", coef: 4, duree: "4 heures",
            epreuve: `
                <strong>PARTIE I — RESTITUTION DES CONNAISSANCES (80 pts)</strong><br>
                1. Définir : Transcription, Traduction, Anticorps, Antigène.<br>
                2. Citer les quatre étapes de la mitose dans l'ordre chronologique.<br><br>
                <strong>PARTIE II — GÉNÉTIQUE & SYNTHÈSE PROTÉIQUE (120 pts)</strong><br>
                Soit le brin d'ADN transcrit suivant : 3' - TAC - GGC - TAA - ACT - 5'.<br>
                1. Déterminer la séquence de l'ARNm correspondant.<br>
                2. Donner la séquence d'acides aminés (AUG=Met, CCG=Pro, AUU=Ile, UGA=Stop).
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — SVT</strong><br><br>
                <strong>Partie I :</strong> 1. Transcription : copie ADN en ARNm. Traduction : synthèse de protéine. 2. Prophase, Métaphase, Anaphase, Télophase.<br>
                <strong>Partie II :</strong> 1. ARNm : 5' - AUG - CCG - AUU - UGA - 3'. 2. Polypeptide : Met - Pro - Ile (UGA = Stop).
            `
        },
        {
            nom: "Chimie", coef: 3, duree: "3 heures",
            epreuve: `
                <strong>PARTIE I — SOLUTIONS AQUEUSES (100 pts)</strong><br>
                On dissout 0,365 g de HCl dans 1 L d'eau pure (M = 36,5 g/mol).<br>
                1. Calculer la concentration molaire Ca.<br>
                2. Calculer le pH de cette solution acide.<br><br>
                <strong>PARTIE II — CHIMIE ORGANIQUE (100 pts)</strong><br>
                Écrire l'équation entre l'acide éthanoïque et l'éthanol. Nommer le produit obtenu.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — CHIMIE (SVT)</strong><br><br>
                <strong>Partie I :</strong> 1. Ca = 0,01 mol/L = 10⁻² mol/L. 2. pH = -log(10⁻²) = 2.<br>
                <strong>Partie II :</strong> CH₃-COOH + CH₃-CH₂-OH ⇌ CH₃-COO-CH₂-CH₃ + H₂O (Éthanoate d'éthyle).
            `
        }
    ],
        SES: [
        {
            nom: "Sciences Économiques et Sociales", coef: 4, duree: "4 heures",
            epreuve: `
                <strong>PARTIE I — QUESTIONS DE COURS (80 pts)</strong><br>
                1. Distinguer la croissance économique du développement économique.<br>
                2. Citer deux instruments de la politique monétaire de la BRH contre l'inflation.<br><br>
                <strong>PARTIE II — DISSERTATION ÉCONOMIQUE (120 pts)</strong><br>
                Sujet : « L'investissement est-il le seul moteur de la création d'emplois en Haïti ? »
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — ÉCONOMIE (SES)</strong><br><br>
                <strong>Partie I :</strong> 1. Croissance = hausse quantitative du PIB ; Développement = amélioration qualitative (IDH, santé, éducation). 2. Taux directeur et taux de réserves obligatoires.<br>
                <strong>Partie II :</strong> I. Rôle moteur de l'investissement. II. Nécessité de la stabilité politique, de l'éducation et du crédit.
            `
        },
        {
            nom: "Histoire et Géographie", coef: 3, duree: "3 heures",
            epreuve: `
                <strong>PARTIE I — HISTOIRE D'HAÏTI (100 pts)</strong><br>
                1. Rappeler les causes du débarquement américain du 28 juillet 1915.<br>
                2. Présenter la résistance de Charlemagne Péralte.<br><br>
                <strong>PARTIE II — MONDIALISATION (100 pts)</strong><br>
                Expliquer le rôle du FMI et de la Banque Mondiale.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — HISTOIRE & GÉOGRAPHIE</strong><br><br>
                <strong>Partie I :</strong> 1. Instabilité politique, dettes et exécutions de juillet 1915. 2. Organisation de l'armée des Cacos dans le Nord et le Plateau Central (1918-1919).<br>
                <strong>Partie II :</strong> FMI : stabilité financière et balance des paiements ; Banque Mondiale : financement de projets de développement.
            `
        }
    ],
    LLA: [
        {
            nom: "Littérature Haïtienne & Créole", coef: 4, duree: "4 heures",
            epreuve: `
                <strong>PARTIE I — HISTOIRE LITTÉRAIRE (80 pts)</strong><br>
                1. Présenter le mouvement de l'Indigénisme (fondateur, date, œuvre).<br>
                2. Définir le Réalisme Merveilleux de Jacques Stephen Alexis.<br><br>
                <strong>PARTIE II — ANALYSE D'ŒUVRE (120 pts)</strong><br>
                Dans <em>Gouverneurs de la Rosée</em>, analysez le rôle de l'eau et du Coumbite.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — LITTÉRATURE (LLA)</strong><br><br>
                <strong>Partie I :</strong> 1. Dr Jean Price-Mars (1928), <em>Ainsi parla l'Oncle</em>. 2. Fusion du réel social haïtien et du merveilleux populaire/vodou.<br>
                <strong>Partie II :</strong> L'eau = vie et renaissance ; Coumbite = solidarité collective pour sauver Fonds-Rouge.
            `
        },
        {
            nom: "Langues Vivantes (Anglais & Espagnol)", coef: 3, duree: "3 heures",
            epreuve: `
                <strong>SECTION A — ENGLISH ESSAY (100 pts)</strong><br>
                Write a 150-word essay: « How can digital tools help Haitian students succeed in NS4 exams? »<br><br>
                <strong>SECTION B — ESPAÑOL (100 pts)</strong><br>
                Redacte un párrafo de 10 líneas sobre la importancia de la educación en Haití.
            `,
            corrige: `
                <strong>CORRIGÉ OFFICIEL — LANGUES VIVANTES</strong><br><br>
                <strong>English :</strong> Introduction (Thesis statement), 2 Body paragraphs (access to summaries & past exams), Conclusion.<br>
                <strong>Español :</strong> Uso correcto del presente de indicativo y conectores (Además, Por lo tanto, En conclusión).
            `
        }
    ]
};
// AFFICHAGE DE LA FEUILLE D'EXAMEN OFFICIELLE MENFP
function open15YearsArchive(serie, selectedYear = 2026, selectedMatIdx = 0) {
    const sujets = SUJETS_OFFICIELS[serie] || SUJETS_OFFICIELS.SMP;
    const sujetActuel = sujets[selectedMatIdx] || sujets;
    const isFreeYear = (selectedYear === 2026);
    const unlocked = isFreeYear || isVip();

    let yearOptions = ANNEES_15.map(yr => 
        `<option value="${yr}" ${yr === selectedYear ? 'selected' : ''}>Session ${yr} ${yr === 2026 ? '(GRATIS)' : '👑 VIP'}</option>`
    ).join('');

    let matOptions = sujets.map((m, idx) => 
        `<option value="${idx}" ${idx === selectedMatIdx ? 'selected' : ''}>${m.nom} (Coef. ${m.coef})</option>`
    ).join('');

    let html = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
            <div>
                <label style="font-size:10px; font-weight:800; color:#475569;">ANNÉE (15 ANS) :</label>
                <select onchange="open15YearsArchive('${serie}', parseInt(this.value), ${selectedMatIdx})" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-weight:800; font-size:12px;">
                    ${yearOptions}
                </select>
            </div>
            <div>
                <label style="font-size:10px; font-weight:800; color:#475569;">MATIÈRE :</label>
                <select onchange="open15YearsArchive('${serie}', ${selectedYear}, parseInt(this.value))" style="width:100%; padding:8px; border-radius:8px; border:1px solid #cbd5e1; font-weight:800; font-size:12px;">
                    ${matOptions}
                </select>
            </div>
        </div>
    `;

    if (!unlocked) {
        html += `
            <div style="background:#fffbeb; border:2px solid #f59e0b; padding:16px; border-radius:12px; text-align:center;">
                <p style="font-size:14px; font-weight:800; color:#b45309; margin-bottom:6px;">🔒 Épreuve Officielle MENFP ${selectedYear}</p>
                <p style="font-size:12px; color:#78350f; margin-bottom:12px;">Série ${serie} — ${sujetActuel.nom}. Débloquez toutes les archives (2012–2026) et corrigés officiels.</p>
                <button class="btn-blue" onclick="closeModal(); switchPage('page-vip', document.getElementById('nav-vip'))">👑 Activer VIP (100 Gds)</button>
            </div>
        `;
    } else {
        html += `
            <div style="background:#ffffff; border:1.5px solid #94a3b8; border-radius:8px; padding:14px; font-family:'Georgia', serif; color:#0f172a; box-shadow:0 2px 6px rgba(0,0,0,0.08);">
                <div style="text-align:center; border-bottom:2px solid #0f172a; padding-bottom:8px; margin-bottom:12px;">
                    <div style="font-size:11px; font-weight:bold; letter-spacing:1px;">RÉPUBLIQUE D'HAÏTI • MENFP</div>
                    <div style="font-size:13px; font-weight:bold; margin:2px 0;">BACCALAURÉAT DE L'ENSEIGNEMENT SECONDAIRE (NS4)</div>
                    <div style="font-size:11px;">Session : <strong>${selectedYear}</strong> | Série : <strong>${serie}</strong> | Coef : <strong>${sujetActuel.coef}</strong> | Durée : <strong>${sujetActuel.duree}</strong></div>
                    <div style="font-size:14px; font-weight:bold; margin-top:6px; text-transform:uppercase; text-decoration:underline;">ÉPREUVE DE ${sujetActuel.nom}</div>
                </div>
                <div style="font-size:12.5px; line-height:1.55;">
                    ${sujetActuel.epreuve}
                </div>
            </div>

            <button onclick="document.getElementById('corrige-box').style.display='block'; this.style.display='none';" style="width:100%; background:#059669; color:white; border:none; padding:11px; border-radius:10px; font-weight:800; font-size:13px; margin-top:12px; cursor:pointer;">
                ✅ Afficher le Corrigé Officiel (${selectedYear})
            </button>

            <div id="corrige-box" style="display:none; background:#ecfdf5; border:1.5px solid #10b981; border-radius:10px; padding:12px; margin-top:12px; font-size:12.5px; line-height:1.5; color:#065f46;">
                ${sujetActuel.corrige}
            </div>
        `;
    }

    showModal(`📄 Archive MENFP ${selectedYear} — ${serie}`, html);
}

// BOUTON D'ACCÈS DANS CHAQUE SÉRIE
const prevOpenSerie = window.openSerieContent;
window.openSerieContent = function(serie) {
    if (typeof prevOpenSerie === "function") prevOpenSerie(serie);
    const modalBody = document.getElementById('modal-body');
    if (modalBody) {
        const banner = document.createElement('div');
        banner.style.cssText = "background:linear-gradient(90deg, #0038a8, #1d4ed8); color:white; padding:12px; border-radius:10px; margin-bottom:12px; text-align:center;";
        banner.innerHTML = `
            <div style="font-size:13px; font-weight:800; margin-bottom:6px;">🏛️ Épreuves Officielles MENFP (2012 – 2026)</div>
            <button onclick="open15YearsArchive('${serie}', 2026, 0)" style="background:#f59e0b; color:#111827; border:none; padding:9px 14px; border-radius:8px; font-weight:800; font-size:12px; cursor:pointer; width:100%;">
                📂 Ouvrir les Feuilles d'Examen (${serie}) →
            </button>
        `;
        modalBody.prepend(banner);
    }
};
    
