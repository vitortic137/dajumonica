## Corrigir a logomarca sem fundo quadriculado

Você tem razão: o arquivo aplicado ficou com o quadriculado como parte da imagem, não como transparência real. Vou refazer a logo corretamente para que apareça apenas:

- O texto “DAJU” em branco
- O círculo/luz neon rosa ao redor, preservando os detalhes e brilho
- Nenhum fundo preto
- Nenhum fundo quadriculado

### Passos

1. **Usar novamente a imagem de referência original**
   - Arquivo: `user-uploads://Aplicações_Logos_Redondas_Daju_Fundo_Transparente.png`
   - Não vou usar a logo atual aplicada, porque ela já está “contaminada” pelo fundo quadriculado.

2. **Gerar transparência real no PNG**
   - Remover o fundo quadriculado e/ou preto convertendo essas áreas para alpha 0.
   - Preservar as áreas brancas do “DAJU”.
   - Preservar as áreas rosa/magenta do anel neon, incluindo o brilho suave em volta.

3. **Salvar a versão correta em `src/assets/logo-daju.png`**
   - Esse é o mesmo arquivo já usado no Header e no footer.
   - Assim a correção entra automaticamente nos dois lugares.

4. **Validar tecnicamente o arquivo final**
   - Confirmar que o PNG final tem pixels transparentes de verdade.
   - Confirmar que o canto/fundo da imagem tem alpha 0, e não pixels cinza/brancos do quadriculado.
   - Confirmar visualmente, se possível, contra fundo escuro para garantir que só apareçam o “DAJU” e o neon rosa.

### Detalhe técnico

Vou processar a imagem com regras de segmentação por cor/alpha: tudo que for padrão de fundo quadriculado ou preto/cinza de fundo será removido; apenas pixels compatíveis com branco do texto e rosa/magenta do neon serão mantidos, com bordas suavizadas para não ficar recortado grosseiramente.