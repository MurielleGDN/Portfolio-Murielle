/*
 * Comportements du portfolio : animations et interactions seulement.
 * Le contenu (textes, projets, niveaux) est écrit directement dans index.html.
 */
(function () {
    'use strict';

    var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var souris = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function $(selecteur) { return document.querySelector(selecteur); }

    function el(balise, classe) {
        var e = document.createElement(balise);
        if (classe) { e.className = classe; }
        return e;
    }

    /* ---------------------------------------------------------
       1. Fin du chargement : le hero apparaît
       --------------------------------------------------------- */
    window.setTimeout(function () {
        document.documentElement.classList.add('pret');
    }, reduit ? 0 : 850);

    /* ---------------------------------------------------------
       2. Images absentes : on les retire pour laisser le cadre de remplacement
       --------------------------------------------------------- */
    document.querySelectorAll('img').forEach(function (img) {
        function retirer() { img.remove(); }
        img.addEventListener('error', retirer);
        // L'erreur a peut-être eu lieu avant que ce script ne s'exécute
        if (img.complete && img.naturalWidth === 0) { retirer(); }
    });

    /* ---------------------------------------------------------
       3. Barre d'XP (progression du scroll) et navigation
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
       4. Texte qui s'écrit tout seul en boucle
       --------------------------------------------------------- */
    var frappe = $('#frappe');
    var phrases = frappe && frappe.dataset.phrases ? frappe.dataset.phrases.split('|') : [];

    if (frappe && phrases.length > 1) {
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
       5. Barres de skills : elles se remplissent au scroll (CSS),
          et repartent de zéro à chaque survol
       --------------------------------------------------------- */
    document.querySelectorAll('.skill').forEach(function (skill) {
        var rempli = skill.querySelector('.barre span');
        if (!rempli) { return; }

        skill.addEventListener('mouseenter', function () {
            var pc = window.getComputedStyle(rempli).getPropertyValue('--pc').trim();
            rempli.style.transition = 'none';
            rempli.style.width = '0';
            void rempli.offsetWidth;
            rempli.style.transition = '';
            rempli.style.width = pc;
        });
    });

    /* ---------------------------------------------------------
       6. Formulaire de contact : ouvre WhatsApp avec le message prêt
       --------------------------------------------------------- */
    var formulaire = $('#formulaire');
    var statut = $('#formulaire-statut');

    if (formulaire) {
        formulaire.addEventListener('submit', function (e) {
            e.preventDefault();
            var nom = formulaire.elements.nom.value.trim();
            var message = formulaire.elements.message.value.trim();
            var numero = String(formulaire.dataset.whatsapp || '');

            if (!nom || !message) {
                statut.textContent = 'Écris ton nom et ton message avant d’envoyer.';
                return;
            }
            // Tant que le numéro n'est pas remplacé dans index.html, on n'ouvre rien
            if (/A_REMPLIR/.test(numero) || !/^\d{8,15}$/.test(numero)) {
                statut.textContent = 'Le numéro WhatsApp n’est pas encore configuré.';
                return;
            }

            var texte = 'Bonjour Murielle, c’est ' + nom + '. ' + message;
            window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(texte), '_blank', 'noopener');
            statut.textContent = 'WhatsApp s’ouvre dans un nouvel onglet.';
            formulaire.reset();
        });
    }

    /* ---------------------------------------------------------
       7. Apparition au scroll (fondu + glissement + léger zoom)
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
       8. Braises orange qui flottent et suivent légèrement la souris
       --------------------------------------------------------- */
    var toile = $('#braises');

    if (toile && !reduit) {
        var ctx = toile.getContext('2d');
        var largeur = 0, hauteur = 0, braises = [], decalage = 0, cibleX = 0, rafBraises = 0;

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
            cibleX = (e.clientX / largeur - 0.5) * 2;   // de -1 à 1
        }, { passive: true });

        function dessiner() {
            ctx.clearRect(0, 0, largeur, hauteur);
            decalage += (cibleX - decalage) * 0.05;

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
       9. Curseur : un rond orange avec une traînée (ordinateur seulement)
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
            points.forEach(function (pt) { pt.el.style.visibility = 'visible'; });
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
