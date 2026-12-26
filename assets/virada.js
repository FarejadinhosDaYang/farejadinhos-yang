/**
 * Farejadinhos da Yang — TEMPORADA ESPECIAL: "Virada da Yang" (Ano Novo)
 *
 * De 26/12 até 1º/01 (23h59, Brasília) o site entra no clima da virada:
 * cabeçalho azul-noite com fio dourado, faixa correndo, 1º slide do banner
 * com contagem regressiva até 2027 e fogos, e a prateleira "🥂 Pra virada"
 * na página inicial. Em 2/01 o site volta sozinho ao normal.
 *
 * Carregado pelo topo.js em todas as páginas; na página inicial também
 * vem direto (logo depois dos slides), pra entrar como 1º slide.
 * Pra testar fora da data: ?virada=1 no endereço (?virada=0 desliga).
 */
(function () {
    if (window.FarejadinhosVirada) return;

    var VIRADA = {
        inicio: "2026-12-26T03:00:00Z",   // 26/12 00h (Brasília)
        meiaNoite: "2027-01-01T03:00:00Z",// 1º/01 00h — Feliz 2027!
        fim: "2027-01-02T03:00:00Z",      // 2/01 00h — volta ao normal
        ano: 2027
    };

    function ativa(agora) {
        if (/[?&]virada=1\b/.test(location.search)) return true;
        if (/[?&]virada=0\b/.test(location.search)) return false;
        var t = (agora || new Date()).getTime();
        return t >= Date.parse(VIRADA.inicio) && t < Date.parse(VIRADA.fim);
    }
    function jaVirou() { return Date.now() >= Date.parse(VIRADA.meiaNoite); }

    // Produtos que combinam com a virada (o resto do site continua igual).
    // A ordem dos grupos é a ordem da prateleira.
    var GRUPOS = [
        /ano novo|r[eé]veillon|\b2027\b|bal[aã]o numeral|ta[cç]as?\b|champanhe|espumante|balde de gelo/i,
        /forma de gelo|coqueteleira|cooler|copo t[eé]rmico/i,
        /caixa de som|caixinha de som|speaker|karaok/i,
        /cortina de (led|luz)|cortina (luz )?led|cord[aã]o (led|de luz)|fio (de )?led|fio fada|luzes? corda|cascata (de )?led|pisca/i,
        /cadeira de praia|guarda.?sol|sa[ií]da de praia|bolsa de praia|esteira de praia|protetor solar|[oó]culos de sol|toalhas? de banho|ventilador port[aá]til|mini ventilador/i,
        /t[eê]nis.*branc|branc[oa].*(t[eê]nis|vestido|camisa|blusa)|vestido branco|camisa branca|\b(camisa|vestido|blusa|bermuda|cal[cç]a|conjunto|saia|macac[aã]o)\b.*\bbranc/i
    ];
    var FORA = /natal|natalin|[aá]rvore|azevinho|papai noel|panetone|academia|shaker|infantil|crian[cç]a|clorador|clarificante|suporte adesivo|pula corda/i;
    function grupo(o) {
        var n = (o && o.produto) || "";
        if (FORA.test(n)) return -1;
        for (var i = 0; i < GRUPOS.length; i++) if (GRUPOS[i].test(n)) return i;
        return -1;
    }
    function daVirada(lista) {
        var vistos = {};
        return (lista || []).map(function (o, i) { return { o: o, g: grupo(o), i: i }; })
            .filter(function (x) { if (x.g < 0 || vistos[x.o.slug]) return false; vistos[x.o.slug] = 1; return true; })
            .sort(function (a, b) { return a.g - b.g || a.i - b.i; })
            .map(function (x) { return x.o; });
    }

    window.FarejadinhosVirada = { VIRADA: VIRADA, ativa: ativa, daVirada: daVirada, jaVirou: jaVirou };
    if (!ativa()) return;

    document.documentElement.classList.add("virada");

    var script = document.currentScript;
    var base = (script && script.getAttribute("data-base")) || "";
    var naHome = function () { return !!document.getElementById("heroSlides"); };

    var css = document.createElement("style");
    css.id = "estilo-virada";
    css.textContent = [
        // cabeçalho azul-noite com fio dourado
        "html.virada header.yang-topo{background:#0E1633;box-shadow:0 2px 0 #E8C36A, 0 6px 18px rgba(14,22,51,.3)}",
        "html.virada .topo-atalhos{background:#162047}",
        "html.virada .topo-atalhos a.destaque{color:#F4D78A}",
        "html.virada .topo-atalhos a.virada-link{color:#0E1633;background:linear-gradient(135deg,#FBE7A9,#E2B44E);border-radius:999px;font-weight:800}",
        // faixa dourada que corre embaixo do cabeçalho
        ".virada-faixa{position:relative;overflow:hidden;background:linear-gradient(90deg,#E2B44E,#FBE7A9 50%,#E2B44E);color:#0E1633;font:800 12.5px 'Work Sans',Arial,sans-serif;letter-spacing:1.4px;text-transform:uppercase;white-space:nowrap;height:30px;display:flex;align-items:center;text-decoration:none}",
        ".virada-faixa .trilho-faixa{display:inline-flex;gap:28px;padding-left:28px;animation:viradaCorre 38s linear infinite}",
        ".virada-faixa .trilho-faixa span:before{content:'✨';margin-right:10px;letter-spacing:0}",
        "@keyframes viradaCorre{from{transform:translateX(0)}to{transform:translateX(-50%)}}",
        // slide do banner: céu de réveillon com fogos
        ".hero-slide.s-virada{position:relative;overflow:hidden;background:radial-gradient(90% 120% at 78% 25%,#2B3A7A 0%,#141D45 45%,#0A1030 100%);color:#F3EEDF}",
        ".hero-slide.s-virada .hero-texto{position:relative;z-index:2}",
        ".hero-slide.s-virada .hero-texto h2{color:#fff}",
        ".hero-slide.s-virada .hero-texto h2 .linha.ouro{background:linear-gradient(90deg,#FBE7A9,#E2B44E);-webkit-background-clip:text;background-clip:text;color:transparent}",
        ".hero-slide.s-virada .hero-cta{background:linear-gradient(135deg,#FBE7A9,#E2B44E);color:#0E1633;box-shadow:0 8px 24px rgba(226,180,78,.35)}",
        ".hero-slide.s-virada p{color:#DCD6C6}",
        // contagem (dias : horas : min : seg)
        ".virada-relogio{margin:2px 0 16px}",
        ".virada-relogio .vr-rotulo{font:700 13px 'Work Sans',Arial,sans-serif;color:#DCD6C6;letter-spacing:.3px;margin-bottom:7px}",
        ".virada-relogio .vr-caixas{display:flex;align-items:flex-start;gap:6px}",
        ".virada-relogio i{font:800 26px/1 'Baloo 2',sans-serif;color:#E2B44E;font-style:normal;padding-top:9px;opacity:.8}",
        ".virada-relogio .vr-caixa{min-width:64px;padding:8px 6px 6px;border-radius:12px;text-align:center;background:linear-gradient(180deg,rgba(251,231,169,.16),rgba(251,231,169,.04));box-shadow:inset 0 0 0 1.5px rgba(251,231,169,.42)}",
        ".virada-relogio .vr-caixa b{display:block;font:800 clamp(26px,3.4vw,36px)/1 'Baloo 2',sans-serif;color:#FBE7A9;font-variant-numeric:tabular-nums}",
        ".virada-relogio .vr-caixa span{display:block;margin-top:3px;font:700 10px 'Work Sans',Arial,sans-serif;letter-spacing:1.2px;text-transform:uppercase;color:#C9C2B0}",
        ".virada-relogio.virou .vr-caixas{display:none}",
        ".virada-relogio.virou .vr-rotulo{font:800 clamp(24px,3vw,32px) 'Baloo 2',sans-serif;color:#FBE7A9}",
        "@media(max-width:520px){.virada-relogio .vr-caixa{min-width:56px}.virada-relogio i{font-size:20px;padding-top:8px}}",
        // Yang + 2027 dourado
        ".virada-visual{position:relative;z-index:2;width:300px;height:290px;display:flex;align-items:flex-end;justify-content:center}",
        ".virada-visual:before{content:'';position:absolute;left:50%;top:52%;width:270px;height:270px;margin:-135px 0 0 -135px;border-radius:50%;background:radial-gradient(circle,rgba(251,231,169,.34) 0%,rgba(251,231,169,.07) 55%,transparent 70%)}",
        ".virada-visual img{position:relative;width:240px;height:auto;filter:drop-shadow(0 18px 28px rgba(0,0,0,.45))}",
        ".virada-visual .ano{position:absolute;top:8px;right:0;transform:rotate(8deg);font:800 44px/1 'Baloo 2',sans-serif;background:linear-gradient(180deg,#FFF3C9,#E2B44E);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 10px rgba(0,0,0,.45))}",
        "@media(max-width:720px){.virada-visual{display:none}}",
        // fogos (só CSS; parados pra quem prefere menos movimento)
        ".fogos{position:absolute;inset:0;pointer-events:none;z-index:1}",
        ".fogos i{position:absolute;width:6px;height:6px;border-radius:50%;opacity:0;animation:estoura 3.2s ease-out infinite}",
        ".fogos i:before,.fogos i:after{content:'';position:absolute;inset:0;border-radius:50%}",
        ".fogos i{box-shadow:0 -34px 0 0 var(--c),24px -24px 0 0 var(--c),34px 0 0 0 var(--c),24px 24px 0 0 var(--c),0 34px 0 0 var(--c),-24px 24px 0 0 var(--c),-34px 0 0 0 var(--c),-24px -24px 0 0 var(--c),0 -18px 0 -1px var(--c),13px 13px 0 -1px var(--c),-13px 13px 0 -1px var(--c)}",
        "@media(max-width:720px){.fogos i:nth-child(1),.fogos i:nth-child(2),.fogos i:nth-child(6){display:none}}",
        "@keyframes estoura{0%{transform:scale(.1);opacity:0}12%{opacity:1}60%{opacity:.9}100%{transform:scale(1.25);opacity:0}}",
        ".fogos .estrela{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.55;animation:pisca 2.6s ease-in-out infinite}",
        "@keyframes pisca{50%{opacity:.1}}",
        "@media (prefers-reduced-motion:reduce){.fogos i{animation:none;opacity:.55}.fogos .estrela,.virada-faixa .trilho-faixa{animation:none}}",
        // prateleira "Pra virada": bloco azul-noite no meio do site creme
        "#viradaSecao{scroll-margin-top:170px}",
        ".prateleira.virada-prateleira{position:relative;background:radial-gradient(120% 140% at 0% 0%,#2B3A7A 0%,#141D45 45%,#0A1030 100%);border-radius:24px;padding:16px 16px 8px;box-shadow:0 14px 34px rgba(14,22,51,.25), inset 0 0 0 1.5px rgba(226,180,78,.4);overflow:hidden}",
        ".prateleira.virada-prateleira > *{position:relative}",
        ".prateleira.virada-prateleira .prateleira-titulo{color:#FBE7A9!important}",
        ".prateleira.virada-prateleira .prateleira-titulo .ic{background:#0E1633!important;box-shadow:0 0 0 1.5px #E2B44E}",
        ".prateleira.virada-prateleira .contagem{color:#C9C2B0!important}",
        ".prateleira.virada-prateleira .trilho-seta{background:#FBE7A9;color:#0E1633}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(css);

    function quando(sel, fn) {
        if (document.querySelector(sel)) fn();
        else document.addEventListener("DOMContentLoaded", fn);
    }

    // ---------- atalho no menu de cima ----------
    quando(".topo-atalhos nav", function () {
        var nav = document.querySelector(".topo-atalhos nav");
        if (!nav || nav.querySelector(".virada-link")) return;
        var a = document.createElement("a");
        a.className = "virada-link";
        a.href = (naHome() ? "" : base + "index.html") + "#viradaSecao";
        a.textContent = "🥂 Virada " + VIRADA.ano;
        nav.insertBefore(a, nav.firstChild);
    });

    // ---------- faixa dourada embaixo do cabeçalho ----------
    function faltam() {
        var d = Math.ceil((Date.parse(VIRADA.meiaNoite) - Date.now()) / 864e5);
        if (jaVirou()) return "Feliz " + VIRADA.ano + "! 🎆";
        return d <= 1 ? "Hoje é a virada!" : "Faltam " + d + " dias pra " + VIRADA.ano;
    }
    quando("header.yang-topo", function () {
        var topo = document.querySelector("header.yang-topo");
        if (!topo || document.querySelector(".virada-faixa")) return;
        var itens = ["Virada da Yang", faltam(), "Tudo pra festa de réveillon", "Look branco, praia e brinde", "Preço conferido todo dia"];
        var html = itens.concat(itens).map(function (t) { return "<span>" + t + "</span>"; }).join("");
        var f = document.createElement("a");
        f.className = "virada-faixa";
        f.href = (naHome() ? "" : base + "index.html") + "#viradaSecao";
        f.innerHTML = '<div class="trilho-faixa">' + html + html + "</div>";
        topo.appendChild(f);
    });

    // ---------- banner: 1º slide (só na página inicial) ----------
    function fogos() {
        var cores = ["#FBE7A9", "#FF8A5B", "#8FD3FF", "#F7A8D8", "#FFFFFF"];
        var lugares = [[12, 22], [34, 10], [58, 26], [82, 14], [70, 62], [22, 70], [92, 48]];
        var h = lugares.map(function (p, i) {
            return '<i style="left:' + p[0] + "%;top:" + p[1] + "%;--c:" + cores[i % cores.length] + ";animation-delay:" + (i * 0.47).toFixed(2) + 's"></i>';
        }).join("");
        for (var k = 0; k < 26; k++) {
            h += '<span class="estrela" style="left:' + ((k * 37) % 100) + "%;top:" + ((k * 53) % 90) + "%;animation-delay:" + ((k % 7) * 0.35).toFixed(2) + 's"></span>';
        }
        return '<div class="fogos" aria-hidden="true">' + h + "</div>";
    }
    function slide() {
        var slides = document.getElementById("heroSlides");
        if (!slides || slides.querySelector(".s-virada")) return;
        // o slide do amigo secreto já passou
        var amigo = slides.querySelector(".s-presentes");
        if (amigo) amigo.remove();
        var s = document.createElement("section");
        s.className = "hero-slide s-virada";
        s.setAttribute("aria-label", "Virada da Yang " + VIRADA.ano);
        s.innerHTML = fogos() +
            '<div class="hero-texto">' +
            '<h2><span class="linha">Virada da Yang</span><span class="linha ouro">Bem-vindo, ' + VIRADA.ano + '!</span></h2>' +
            '<div class="virada-relogio" aria-live="off"><div class="vr-rotulo"></div><div class="vr-caixas">' +
            '<div class="vr-caixa"><b data-u="d">00</b><span>dias</span></div><i>:</i>' +
            '<div class="vr-caixa"><b data-u="h">00</b><span>horas</span></div><i>:</i>' +
            '<div class="vr-caixa"><b data-u="m">00</b><span>min</span></div><i>:</i>' +
            '<div class="vr-caixa"><b data-u="s">00</b><span>seg</span></div>' +
            "</div></div>" +
            "<p>Taça pro brinde, luz pra festa, caixinha de som e o look branco — a Yang farejou tudo pra virada. 🐾</p>" +
            '<a class="hero-cta" href="#viradaSecao">🥂 Ver tudo pra virada</a>' +
            "</div>" +
            '<figure class="hero-visual virada-visual" aria-hidden="true">' +
            '<picture><source srcset="assets/yang-ilustrada.webp" type="image/webp"><img src="assets/yang-ilustrada.png" alt="" width="532" height="640"></picture>' +
            '<div class="ano">' + VIRADA.ano + "</div></figure>";
        slides.insertBefore(s, slides.firstChild);
        relogio(s.querySelector(".virada-relogio"));
    }
    function relogio(el) {
        if (!el) return;
        var alvo = Date.parse(VIRADA.meiaNoite);
        var rot = el.querySelector(".vr-rotulo"), u = {};
        ["d", "h", "m", "s"].forEach(function (k) { u[k] = el.querySelector('[data-u="' + k + '"]'); });
        var dois = function (n) { return (n < 10 ? "0" : "") + n; };
        function tique() {
            var r = Math.floor((alvo - Date.now()) / 1000);
            if (r <= 0) { el.classList.add("virou"); rot.textContent = "🎆 Feliz " + VIRADA.ano + "!"; return; }
            var d = Math.floor(r / 86400), h = Math.floor(r % 86400 / 3600), m = Math.floor(r % 3600 / 60), s = r % 60;
            rot.textContent = "Faltam pra " + VIRADA.ano;
            u.d.textContent = dois(d); u.h.textContent = dois(h); u.m.textContent = dois(m); u.s.textContent = dois(s);
        }
        tique();
        setInterval(tique, 1000);
    }
    if (naHome()) slide();
    else document.addEventListener("DOMContentLoaded", function () { if (naHome()) slide(); });
})();
