# Findings

## Pesquisas
- O usuário forneceu duas URLs: a página atual (iazos.com.br) para extrair a copy, e a referência visual (iarevolution.com.br) para o estilo.
- O site antigo parece utilizar renderização client-side, portanto, pode ser necessário rodar um scraper com browser headless para obter o texto exato se não estiver no HTML estático.

## Descobertas
- **Objetivo:** Conversão direta de vendas.
- **Estética Desejada:** Sofisticada, remetendo à Inteligência Artificial. Cores: Branco, Azul, Preto.
- **Deploy:** GitHub -> Vercel.

## Restrições
- **Não** criar integrações complexas de API no botão de compra: usar apenas o link direto da Hotmart.
- A Copy (textos da página) é absoluta e não deve ser alterada em relação à página original.
