// O link de e-mail só abre se a pessoa tiver um programa de e-mail. Por isso o clique também copia o endereço e avisa.
for (const a of document.querySelectorAll('a[href^="mailto:"]')) a.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(a.href.slice(7).split("?")[0]); } catch { return; }
  document.querySelector(".copiado")?.remove();
  const aviso = Object.assign(document.createElement("p"), { className: "copiado" });
  aviso.setAttribute("role", "status");
  document.body.append(aviso);
  aviso.textContent = "Endereço copiado: contato@elcamargo.com.br. É só colar no seu e-mail.";
  setTimeout(() => aviso.remove(), 6000);
});
