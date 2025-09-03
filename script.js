// Seleciona o formulário pelo ID
const form = document.getElementById("form-orcamento");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Impede envio normal do formulário

  // Número do WhatsApp para onde a mensagem será enviada (com código do país e DDD)
  const numero = "555493631112";

  // Captura os valores do formulário
  const nome = document.querySelector("#nome").value;
  const whatsapp = document.querySelector("#whatsapp").value;
  const marca = document.querySelector("#marca").value;
  const problema = document.querySelector("#problema").value;
 const mensagem = document.querySelector("#mensagem").value;

  // Validação simples (pode ser expandida)
  if (!nome || !whatsapp || !marca || !problema || !mensagem) {
    alert("Por favor, preencha todos os campos.");
    return;
  }
// Monta a mensagem formatada para o WhatsApp
const texto =
  `*Novo pedido de orçamento*\n\n` +
  `*Nome:* ${nome}\n` +
  `*WhatsApp:* ${whatsapp}\n` +
  `*Modelo do Aparelho:* ${marca}\n` +
  `*Problema:* ${problema}\n` +
  `*Descrição:* ${mensagem}`;

  const textoCodificado = encodeURIComponent(texto);

   // Cria a URL para abrir o WhatsApp com a mensagem
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  // Abre o WhatsApp em nova aba
  window.open(url, "_blank");

  // Opcional: resetar o formulário após envio
  form.reset();
});