document.addEventListener("click", function (e) {
  var botao = e.target.closest(".faq-pergunta");
  if (botao) {
    var item = botao.closest(".faq-item");
    var jaAberto = item.classList.contains("aberto");
    document.querySelectorAll(".faq-item").forEach(function (o) { o.classList.remove("aberto"); });
    if (!jaAberto) item.classList.add("aberto");
    return;
  }
  var link = e.target.closest('a[href^="#"]');
  if (link) {
    var alvo = document.querySelector(link.getAttribute("href"));
    if (!alvo) return;
    e.preventDefault();
    alvo.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
