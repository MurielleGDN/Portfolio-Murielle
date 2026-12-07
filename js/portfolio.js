
(function () {
    'use strict';

    var D = window.PORTFOLIO;
    if (!D) { return; }

    var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var souris = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function $(selecteur) { return document.querySelector(selecteur); }

    // Crée un élément avec une classe et un texte (le texte est inséré sans risque)
    function el(balise, classe, texte) {
        var e = document.createElement(balise);
        if (classe) { e.className = classe; }
        if (texte !== undefined) { e.textContent = texte; }
        return e;
    }

    /* ---------------------------------------------------------
       1. Fin du chargement : le hero apparaît
       --------------------------------------------------------- */
    window.setTimeout(function () {
        document.documentElement.classList.add('pret');
    }, reduit ? 0 : 850);

    /* ---------------------------------------------------------
       2. Barre d'XP (progression du scroll) et navigation
       --------------------------------------------------------- */
    var barreXp = $('#xp-barre');
    var nav = $('#nav');
    var attente = false;

    function majScroll() {
        var haut = window.scrollY || document.documentElement.scrollTop;
        var total = document.documentElement.scrollHeight - window.innerHeight;
        var part = total > 0 ? Math.min(haut / total, 1) : 0;
        barreXp.style.transform = 'scaleX(' + part + ')';
        nav.classList.toggle('nav--fond', haut > 40);
        attente = false;
    }

    window.addEventListener('scroll', function () {
        if (!attente) { attente = true; window.requestAnimationFrame(majScroll); }
    }, { passive: true });
    window.addEventListener('resize', majScroll);
    majScroll();

    /* ---------------------------------------------------------
       3. Texte qui s'écrit tout seul en boucle
       --------------------------------------------------------- */
    var frappe = $('#frappe');
    var phrases = D.phrases || [];

    if (frappe && phrases.length) {
        if (reduit) {
            var k = 0;
            window.setInterval(function () {
                k = (k + 1) % phrases.length;
                frappe.textContent = phrases[k];
            }, 3000);
        } else {
            var indice = 0, lettres = 0, efface = false;
            frappe.textContent = '';

            (function boucle() {
                var phrase = phrases[indice];
                var delai = 75;

                if (!efface) {
                    lettres++;
                    if (lettres === phrase.length) { efface = true; delai = 1300; }
                } else {
                    lettres--;
                    delai = 35;
                    if (lettres === 0) { efface = false; indice = (indice + 1) % phrases.length; delai = 300; }
                }

                frappe.textContent = phrase.slice(0, lettres);
                window.setTimeout(boucle, delai);
            })();
        }
    }

    /* ---------------------------------------------------------
       4. Rendu du contenu : expérience, skills, projets
       --------------------------------------------------------- */
    function classeEtat(etat) {
        if (etat === 'TERMINÉ' || etat === 'EN LIGNE') { return 'etat--fini'; }
        if (etat === 'À VENIR') { return 'etat--avenir'; }
        return 'etat--cours';
    }

    // Expérience
    var conteneurExp = $('#experiences');
    (D.experiences || []).forEach(function (e, i) {
        var carte = el('article', 'carte reveal');
        carte.style.setProperty('--d', (i * 0.15) + 's');

        var haut = el('div', 'exp__haut');
        haut.appendChild(el('span', 'exp__type', e.type));
        haut.appendChild(el('span', 'etat ' + classeEtat(e.etat), e.etat));

        carte.appendChild(haut);
        carte.appendChild(el('h3', 'carte__titre', e.titre));
        carte.appendChild(el('p', 'exp__date', e.periode));
        carte.appendChild(el('p', 'carte__texte', e.texte));
        carte.appendChild(el('p', 'exp__resultat', e.resultat));
        conteneurExp.appendChild(carte);
    });

    // Skills : la barre se remplit à l'apparition et à chaque survol
    var NIVEAUX = {
        3: { mot: 'Maîtrisé', pc: 92 },
        2: { mot: 'En progression', pc: 66 },
        1: { mot: 'Notions', pc: 34 }
    };

    var conteneurSkills = $('#skills-grille');
    (D.skills || []).forEach(function (boite, i) {
        var b = el('article', 'carte boite reveal');
        b.style.setProperty('--d', (i * 0.12) + 's');
        b.appendChild(el('h3', 'boite__titre', boite.titre));

        boite.barres.forEach(function (ligne) {
            var niveau = NIVEAUX[ligne[1]] || NIVEAUX[1];
            var skill = el('div', 'skill');

            var tete = el('div', 'skill__tete');
            tete.appendChild(el('span', '', ligne[0]));
            tete.appendChild(el('span', 'skill__niveau', niveau.mot));

            var barre = el('div', 'barre');
            var rempli = el('span');
            rempli.style.setProperty('--pc', niveau.pc + '%');
            barre.appendChild(rempli);

            skill.appendChild(tete);
            skill.appendChild(barre);

            // Au survol, la barre repart de zéro et se remplit à nouveau
            skill.addEventListener('mouseenter', function () {
                rempli.style.transition = 'none';
                rempli.style.width = '0';
                void rempli.offsetWidth;
                rempli.style.transition = '';
                rempli.style.width = niveau.pc + '%';
            });

            b.appendChild(skill);
        });

        if (boite.aussi && boite.aussi.length) {
            var aussi = el('div', 'aussi');
            aussi.appendChild(el('p', 'aussi__titre', 'Aussi dans mon parcours'));
            var liste = el('div', 'aussi__liste');
            boite.aussi.forEach(function (nom) { liste.appendChild(el('span', 'puce', nom)); });
            aussi.appendChild(liste);
            b.appendChild(aussi);
        }

        conteneurSkills.appendChild(b);
    });

    // Projets
    function lien(texte, url, plein) {
        var a = el('a', 'btn btn--petit' + (plein ? ' btn--plein' : ''), texte);
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        return a;
    }

    var conteneurProjets = $('#projets-liste');
    (D.projets || []).forEach(function (p, i) {
        var carte = el('article', 'carte proj reveal');
        carte.style.setProperty('--d', (i % 3 * 0.12) + 's');

        var visuel = el('div', 'proj__image');
        visuel.appendChild(el('span', 'proj__ph', p.titre));

        if (p.image) {
            var img = el('img');
            img.src = p.image;
            img.alt = 'Capture d’écran du projet ' + p.titre;
            img.loading = 'lazy';
            img.addEventListener('error', function () { img.remove(); });
            visuel.appendChild(img);
        }

        visuel.appendChild(el('span', 'etat proj__etat ' + classeEtat(p.etat), p.etat));

        var corps = el('div', 'proj__corps');
        corps.appendChild(el('h3', 'carte__titre', p.titre));
        corps.appendChild(el('p', 'carte__texte', p.resume));
        if (p.stack && p.stack.length) { corps.appendChild(el('p', 'proj__stack', p.stack.join(' · '))); }

        var actions = el('div', 'proj__actions');
        if (p.demo) { actions.appendChild(lien('Voir en ligne', p.demo, true)); }
       /* if (p.code) { actions.appendChild(lien('Code GitHub', p.code, false)); }*/
        if (!p.demo && !p.code) { actions.appendChild(el('span', 'proj__bientot', 'Lien bientôt disponible')); }
        corps.appendChild(actions);

        carte.appendChild(visuel);
        carte.appendChild(corps);
        conteneurProjets.appendChild(carte);
    });

    /* ---------------------------------------------------------
       5. Contact : liens, pied de page et formulaire WhatsApp
       --------------------------------------------------------- */
    var ICONES = {
        github: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3zM9.5 9.75h3.83v1.54h.05c.53-.96 1.84-1.97 3.78-1.97 4.04 0 4.84 2.66 4.84 6.12V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4z"/></svg>',
        whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.2 14.1c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>'
    };

    var C = D.contact || {};
    var numero = String(C.whatsapp || '').replace(/\D/g, '');
    var listeReseaux = $('#reseaux');

    function reseau(nom, url, icone) {
        var li = el('li');
        var a = el('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.setAttribute('aria-label', nom);
        a.innerHTML = icone;           // icônes écrites dans ce fichier, pas de données externes
        a.appendChild(document.createTextNode(nom));
        li.appendChild(a);
        listeReseaux.appendChild(li);
    }

    if (C.github) { reseau('GitHub', C.github, ICONES.github); }
    if (C.linkedin) { reseau('LinkedIn', C.linkedin, ICONES.linkedin); }
    if (numero) { reseau('WhatsApp', 'https://wa.me/' + numero, ICONES.whatsapp); }

    if (C.email) {
        var pied = $('#pied-email');
        pied.appendChild(document.createTextNode('· '));
        var mail = el('a', '', C.email);
        mail.href = 'mailto:' + C.email;
        pied.appendChild(mail);
    }

    var formulaire = $('#formulaire');
    var statut = $('#formulaire-statut');

    formulaire.addEventListener('submit', function (e) {
        e.preventDefault();
        var nom = formulaire.elements.nom.value.trim();
        var message = formulaire.elements.message.value.trim();

        if (!nom || !message) {
            statut.textContent = 'Écris ton nom et ton message avant d’envoyer.';
            return;
        }
        if (!numero) {
            statut.textContent = 'Le numéro WhatsApp n’est pas encore configuré.';
            return;
        }

        var texte = 'Bonjour Murielle, c’est ' + nom + '. ' + message;
        window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(texte), '_blank', 'noopener');
        statut.textContent = 'WhatsApp s’ouvre dans un nouvel onglet.';
        formulaire.reset();
    });

    /* ---------------------------------------------------------
       6. Apparition au scroll (fondu + glissement + léger zoom)
       --------------------------------------------------------- */
    var elements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        var observateur = new IntersectionObserver(function (entrees) {
            entrees.forEach(function (entree) {
                if (!entree.isIntersecting) { return; }
                var cible = entree.target;
                cible.classList.add('visible');
                // Après l'apparition, on enlève le délai pour que le survol soit réactif
                window.setTimeout(function () { cible.classList.add('vu'); }, 1200);
                observateur.unobserve(cible);
            });
        }, { threshold: 0.12 });

        elements.forEach(function (e) { observateur.observe(e); });
    } else {
        elements.forEach(function (e) { e.classList.add('visible'); });
    }

    /* ---------------------------------------------------------
       7. Braises orange qui flottent et suivent légèrement la souris
       --------------------------------------------------------- */
    var toile = $('#braises');

    if (toile && !reduit) {
        var ctx = toile.getContext('2d');
        var largeur = 0, hauteur = 0, braises = [], decalage = 0, cible = 0, rafBraises = 0;

        function nouvelleBraise(depart) {
            return {
                x: Math.random() * largeur,
                y: depart ? Math.random() * hauteur : hauteur + 10,
                r: Math.random() * 1.8 + 0.6,
                v: Math.random() * 0.5 + 0.25,
                phase: Math.random() * Math.PI * 2,
                alpha: Math.random() * 0.5 + 0.3,
                feu: Math.random() < 0.4
            };
        }

        function dimensionner() {
            var ratio = Math.min(window.devicePixelRatio || 1, 2);
            largeur = window.innerWidth;
            hauteur = window.innerHeight;
            toile.width = largeur * ratio;
            toile.height = hauteur * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            var nombre = largeur < 700 ? 26 : 55;
            braises = [];
            for (var i = 0; i < nombre; i++) { braises.push(nouvelleBraise(true)); }
        }

        window.addEventListener('resize', dimensionner);
        dimensionner();

        window.addEventListener('pointermove', function (e) {
            cible = (e.clientX / largeur - 0.5) * 2;   // de -1 à 1
        }, { passive: true });

        function dessiner() {
            ctx.clearRect(0, 0, largeur, hauteur);
            decalage += (cible - decalage) * 0.05;

            for (var i = 0; i < braises.length; i++) {
                var b = braises[i];
                b.phase += 0.015;
                b.y -= b.v;
                b.x += Math.sin(b.phase) * 0.35 + decalage * 0.35 * b.r;

                if (b.y < -10 || b.x < -10 || b.x > largeur + 10) { braises[i] = nouvelleBraise(false); continue; }

                var couleur = b.feu ? '255,165,0' : '255,107,0';
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r * 3.2, 0, 6.2832);
                ctx.fillStyle = 'rgba(' + couleur + ',' + (b.alpha * 0.12) + ')';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r, 0, 6.2832);
                ctx.fillStyle = 'rgba(' + couleur + ',' + b.alpha + ')';
                ctx.fill();
            }
            rafBraises = window.requestAnimationFrame(dessiner);
        }

        rafBraises = window.requestAnimationFrame(dessiner);

        // On met l'animation en pause quand l'onglet n'est pas visible
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) { window.cancelAnimationFrame(rafBraises); }
            else { rafBraises = window.requestAnimationFrame(dessiner); }
        });
    }

    /* ---------------------------------------------------------
       8. Curseur : un rond orange avec une traînée (ordinateur seulement)
       --------------------------------------------------------- */
    if (souris && !reduit) {
        document.body.classList.add('curseur-actif');

        var NB = 9;
        var points = [];
        for (var n = 0; n < NB; n++) {
            var taille = n === 0 ? 22 : Math.max(3, 11 - n);
            var p = el('div', 'traine' + (n === 0 ? ' traine--tete' : ''));
            p.style.width = taille + 'px';
            p.style.height = taille + 'px';
            p.style.opacity = n === 0 ? '1' : String(0.7 - n * 0.07);
            p.style.visibility = 'hidden';
            document.body.appendChild(p);
            points.push({ el: p, x: -100, y: -100, t: taille });
        }

        var sx = -100, sy = -100;

        window.addEventListener('pointermove', function (e) {
            sx = e.clientX;
            sy = e.clientY;
            points[0].el.style.visibility = 'visible';
            for (var i = 1; i < points.length; i++) { points[i].el.style.visibility = 'visible'; }
        }, { passive: true });

        document.addEventListener('mouseleave', function () {
            points.forEach(function (pt) { pt.el.style.visibility = 'hidden'; });
        });

        // Le rond grandit quand on survole quelque chose de cliquable
        document.addEventListener('pointerover', function (e) {
            var cliquable = e.target.closest && e.target.closest('a, button, .carte');
            points[0].el.classList.toggle('actif', !!cliquable);
        });

        (function suivre() {
            var x = sx, y = sy;
            points.forEach(function (pt, i) {
                pt.x += (x - pt.x) * (i === 0 ? 0.55 : 0.42);
                pt.y += (y - pt.y) * (i === 0 ? 0.55 : 0.42);
                pt.el.style.transform = 'translate3d(' + (pt.x - pt.t / 2) + 'px,' + (pt.y - pt.t / 2) + 'px,0)';
                x = pt.x;
                y = pt.y;
            });
            window.requestAnimationFrame(suivre);
        })();
    }
})();
