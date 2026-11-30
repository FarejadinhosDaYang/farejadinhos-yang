/**
 * Farejadinhos da Yang — Favoritos ❤️ (sem login, fica salvo no celular da pessoa)
 *
 * Carregado pelo topo.js em todas as páginas.
 *  - põe um ♡ no canto da foto de todo card de oferta (.oferta-card[data-slug])
 *  - na página da oferta, põe "♡ Salvar nos favoritos" embaixo do PEGAR OFERTA
 *  - põe o atalho "❤️ Favoritos (n)" na barra do topo
 * A lista fica em localStorage "fareja_favoritos": [{slug, produto, preco, img, t}]
 * A página /favoritos/ mostra tudo, com o preço de agora e se baixou desde que salvou.
 */
(function () {
    var script = document.currentScript;
    var base = (script && script.getAttribute("data-base")) || "";
    var CHAVE = "fareja_favoritos";

    function ler() {
        try { var l = JSON.parse(localStorage.getItem(CHAVE) || "[]"); return Array.isArray(l) ? l : []; } catch (e) { return []; }
    }
    function gravar(l) { try { localStorage.setItem(CHAVE, JSON.stringify(l.slice(0, 200))); } catch (e) {} }
    function tem(slug) { return ler().some(function (f) { return f.slug === slug; }); }

    function alternar(dados) {
        var l = ler();
        var i = -1;
        l.forEach(function (f, k) { if (f.slug === dados.slug) i = k; });
        if (i >= 0) l.splice(i, 1);
        else l.unshift({ slug: dados.slug, produto: dados.produto || "", preco: dados.preco || "", img: dados.img || "", t: Date.now() });
        gravar(l);
        atualizarTudo();
        vigiar(dados, i < 0);
        if (i < 0) aviso(avisosLigados() ? "❤️ Salvo · 🔔 a Yang avisa se baixar" : "❤️ Salvo nos favoritos");
        return i < 0;
    }

    // 🔔 "avisar quando algum favorito baixar" (ligado na página /favoritos/):
    // quem ligou ganha o alerta de queda de preço em todo favorito novo, e perde ao tirar
    var CHAVE_AVISOS = "fareja_fav_avisos";
    function avisosLigados() { try { return localStorage.getItem(CHAVE_AVISOS) === "1"; } catch (e) { return false; } }
    function numero(p) {
        var m = String(p || "").replace(/[^\d,\.]/g, "").match(/[\d\.]+(,\d{1,2})?/);
        return m ? Number(m[0].replace(/\./g, "").replace(",", ".")) || 0 : 0;
    }
    function vigiar(dados, entrou) {
        var A = window.FarejadinhosAvisos;
        if (!avisosLigados() || !A || A.suporte() !== "ok" || !dados.slug) return;
        if (entrou) { var n = numero(dados.preco); if (n > 0) A.avisarQuandoBaixar(dados.slug, n).catch(function () {}); }
        else A.cancelarAlerta(dados.slug).catch(function () {});
    }

    window.FarejadinhosFavoritos = { ler: ler, gravar: gravar, tem: tem, alternar: alternar, avisosLigados: avisosLigados, numero: numero, CHAVE_AVISOS: CHAVE_AVISOS };

    // ---------- estilo ----------
    var css = document.createElement("style");
    css.textContent =
        ".oferta-card{position:relative}" +
        ".fav-card{position:absolute;top:8px;right:8px;z-index:4;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.94);box-shadow:0 2px 8px rgba(43,27,18,.22);font-size:18px;line-height:36px;text-align:center;cursor:pointer;padding:0;color:#C21A24;transition:transform .12s}" +
        ".fav-card:hover{transform:scale(1.08)}" +
        ".fav-card.ligado{background:#fff}" +
        ".oferta-card .badge-desconto{top:50px!important}" +
        "@media(max-width:560px){.fav-card{width:32px;height:32px;line-height:32px;font-size:16px;top:6px;right:6px}.oferta-card .badge-desconto{top:44px!important}}" +
        ".fav-pagina{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin:10px 0 0;padding:11px 14px;border-radius:12px;border:2px solid #E5232E;background:#fff;color:#C21A24;font:700 15px 'Work Sans',system-ui,sans-serif;cursor:pointer}" +
        ".fav-pagina.ligado{background:#FFECEC}" +
        ".fav-pop{animation:favPop .35s ease}@keyframes favPop{40%{transform:scale(1.25)}}" +
        ".fav-topo b{display:inline-block;min-width:18px;margin-left:4px;padding:1px 5px;border-radius:999px;background:#E5232E;color:#fff;font-size:11px;text-align:center}" +
        ".fav-aviso{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;background:#2B1B12;color:#fff;padding:10px 16px;border-radius:999px;font:600 14px 'Work Sans',sans-serif;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:0;transition:opacity .2s}" +
        ".fav-aviso.on{opacity:1}" +
        "@media (prefers-reduced-motion:reduce){.fav-pop{animation:none}}";
    document.head.appendChild(css);

    var avisoEl = null, avisoT = null;
    function aviso(txt) {
        if (!avisoEl) { avisoEl = document.createElement("div"); avisoEl.className = "fav-aviso"; avisoEl.setAttribute("role", "status"); document.body.appendChild(avisoEl); }
        avisoEl.innerHTML = txt + ' · <a href="' + base + 'favoritos/" style="color:#FFC94D">ver</a>';
        avisoEl.classList.add("on");
        clearTimeout(avisoT);
        avisoT = setTimeout(function () { avisoEl.classList.remove("on"); }, 2600);
    }

    function coracao(btn, ligado) {
        btn.classList.toggle("ligado", ligado);
        btn.setAttribute("aria-pressed", ligado ? "true" : "false");
        btn.setAttribute("aria-label", ligado ? "Tirar dos favoritos" : "Salvar nos favoritos");
        btn.title = ligado ? "Tirar dos favoritos" : "Salvar nos favoritos";
    }

    // ---------- cards ----------
    function dadosDoCard(card) {
        var img = card.querySelector(".img-wrap img, img");
        var nome = card.querySelector("h3");
        var preco = card.querySelector(".preco");
        return {
            slug: card.getAttribute("data-slug"),
            produto: nome ? nome.textContent.trim() : "",
            preco: preco ? preco.textContent.replace(/a partir de/i, "").trim() : "",
            img: img ? img.src : ""
        };
    }

    function enfeitarCards() {
        var cards = document.querySelectorAll(".oferta-card[data-slug]");
        for (var i = 0; i < cards.length; i++) {
            var card = cards[i];
            if (!card.querySelector(".img-wrap")) continue;
            var btn = card.querySelector(":scope > .fav-card");
            if (!btn) {
                btn = document.createElement("button");
                btn.type = "button";
                btn.className = "fav-card";
                btn.textContent = "♡";
                card.appendChild(btn);   // fora do link do card: tocar no coração não abre a oferta
            }
            var lig = tem(card.getAttribute("data-slug"));
            // só mexe se mudou (senão o MutationObserver fica disparando sem parar)
            if (btn.textContent !== (lig ? "❤️" : "♡")) btn.textContent = lig ? "❤️" : "♡";
            if (btn.classList.contains("ligado") !== lig || !btn.hasAttribute("aria-pressed")) coracao(btn, lig);
        }
    }

    document.addEventListener("click", function (e) {
        var btn = e.target.closest && e.target.closest(".fav-card");
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        var card = btn.closest(".oferta-card[data-slug]");
        if (!card) return;
        alternar(dadosDoCard(card));
        btn.classList.remove("fav-pop"); void btn.offsetWidth; btn.classList.add("fav-pop");
    });

    // ---------- página da oferta ----------
    var slugPagina = (location.pathname.match(/\/ofertas\/([^\/]+)\/?(index\.html)?$/) || [])[1];
    if (slugPagina) slugPagina = decodeURIComponent(slugPagina);

    function enfeitarPagina() {
        if (!slugPagina || document.querySelector(".fav-pagina")) return;
        var pegar = document.querySelector(".content a.btn, a.btn");
        if (!pegar) return;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "fav-pagina";
        pegar.insertAdjacentElement("afterend", btn);
        btn.addEventListener("click", function () {
            var h1 = document.querySelector("h1");
            var img = document.querySelector("img.product");
            var preco = document.querySelector(".price");
            alternar({
                slug: slugPagina,
                produto: h1 ? h1.textContent.trim() : document.title,
                preco: preco ? preco.textContent.trim() : "",
                img: img ? img.src : ""
            });
            btn.classList.remove("fav-pop"); void btn.offsetWidth; btn.classList.add("fav-pop");
        });
    }

    function atualizarPagina() {
        var btn = document.querySelector(".fav-pagina");
        if (!btn) return;
        var lig = tem(slugPagina);
        btn.innerHTML = lig ? "❤️ Nos seus favoritos" : "♡ Salvar nos favoritos";
        coracao(btn, lig);
    }

    // ---------- atalho no topo ----------
    function atalhoTopo() {
        var nav = document.querySelector(".topo-atalhos nav");
        if (!nav) return;
        var a = nav.querySelector(".fav-topo");
        if (!a) {
            a = document.createElement("a");
            a.className = "fav-topo";
            a.href = base + "favoritos/";
            // logo depois de "🎁 Presentes" (ou de "Ofertas do dia")
            var depois = nav.querySelector('a[href$="presentes/"]') || nav.querySelector("a.destaque");
            nav.insertBefore(a, depois ? depois.nextSibling : null);
        }
        var n = ler().length;
        a.innerHTML = "❤️ Favoritos" + (n ? "<b>" + n + "</b>" : "");
    }

    function atualizarTudo() { enfeitarCards(); atualizarPagina(); atalhoTopo(); }

    function iniciar() {
        enfeitarPagina();
        atualizarTudo();
        // cards montados depois (lista, prateleiras, mais pegados): enfeita quando aparecem
        var pendente = false;
        new MutationObserver(function () {
            if (pendente) return;
            pendente = true;
            requestAnimationFrame(function () { pendente = false; enfeitarCards(); });
        }).observe(document.body, { childList: true, subtree: true });
        // outra aba mexeu nos favoritos
        window.addEventListener("storage", function (e) { if (e.key === CHAVE) atualizarTudo(); });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
    else iniciar();
})();
