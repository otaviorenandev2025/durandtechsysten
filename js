// ===== CONFIGURAÇÃO (edite aqui) =====
const WHATSAPP = "5553997073648"; // DDI + DDD + número
const MSG_PADRAO = "olá, gostaria de fazer um orçamento";
// =====================================

const SERVICOS = [
 ["🛡️","Manutenção Preventiva","Limpeza interna, troca de pasta térmica, verificação de temperaturas e saúde do sistema."],
 ["🔧","Manutenção Corretiva","Diagnóstico e reparo de defeitos, travamentos, tela azul, não liga e outros problemas."],
 ["🖥️","Montagem de PCs","Montagem completa de PC comum, gamer e workstation, com organização de cabos e testes."],
 ["⬆️","Upgrade de Hardware","SSD, memória RAM, placa de vídeo, processador e fonte para deixar seu PC muito mais rápido."],
 ["💿","Formatação e Instalação","Windows, drivers, programas essenciais e otimização, com backup dos seus arquivos."],
 ["🦠","Remoção de Vírus","Limpeza de vírus, malware e programas indesejados, com proteção e orientações de segurança."],
 ["🌐","Redes e Wi-Fi","Instalação e configuração de roteadores, redes cabeadas, repetidores e Wi-Fi empresarial."],
 ["🖨️","Impressoras e Periféricos","Instalação e configuração de impressoras, scanners e compartilhamento em rede."],
 ["💾","Backup e Recuperação","Backup seguro e tentativa de recuperação de arquivos apagados ou de HD/SSD com problema."],
 ["📧","E-mail e Contas","Configuração de e-mail profissional, Outlook, Google Workspace e Microsoft 365."],
 ["🏢","Suporte para Empresas","Manutenção de estações, rede, servidor de arquivos e suporte recorrente para escritórios."],
 ["👨‍💻","Programação e Sistemas","Sites, landing pages, sistemas de gestão e automações sob medida para o seu negócio."],
];

function whatsLink(mensagem){
  return `https://web.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(mensagem)}`;
}

// Botões de WhatsApp
document.querySelectorAll("[data-whats]").forEach(a=>{
  a.href = whatsLink(MSG_PADRAO);
  a.target = "_blank"; a.rel = "noopener";
});

// Serviços + select do formulário
const grid = document.getElementById("servicesGrid");
const select = document.getElementById("servicoSelect");
SERVICOS.forEach(([icon,titulo,desc])=>{
  const card=document.createElement("article");
  card.className="card";
  card.innerHTML=`<div class="icon">${icon}</div><h3>${titulo}</h3><p>${desc}</p><span>Pedir orçamento →</span>`;
  card.onclick=()=>{ select.value=titulo; document.getElementById("orcamento").scrollIntoView({behavior:"smooth"}); };
  grid.appendChild(card);
  select.add(new Option(titulo,titulo));
});
select.add(new Option("Outro serviço","Outro serviço"));

// Formulário de orçamento -> WhatsApp
document.getElementById("budgetForm").addEventListener("submit", e=>{
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const msg =
`olá, gostaria de fazer um orçamento

*Nome:* ${d.nome}
*Meu WhatsApp:* ${d.telefone || "não informado"}
*Serviço:* ${d.servico}
*Equipamento:* ${d.equipamento}
*Urgência:* ${d.urgencia}
*Atendimento:* ${d.atendimento}

*Descrição:*
${d.descricao}`;
  window.open(whatsLink(msg), "_blank");
});

// Menu mobile e ano
document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.getElementById("year").textContent=new Date().getFullYear();
