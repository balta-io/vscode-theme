# balta Theme

Temas claro e escuro do balta para o VS Code, com base no design system da marca: roxo `#7746FF` como assinatura, neutros frios e contraste de pelo menos 4.5:1 em todo o código.

- **balta Dark**: fundo `#121217`, barras laterais em `#0E0E11`.
- **balta Light**: fundo `#FFFFFF`, barras laterais em `#F8F8F8`.

## Como usar

1. Instale a extensão.
2. Abra a paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`) e escolha **Preferences: Color Theme**.
3. Selecione **balta Dark** ou **balta Light**.

Para alternar sozinho com o tema do sistema operacional:

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "balta Dark",
  "workbench.preferredLightColorTheme": "balta Light"
}
```

## Fonte recomendada

O design system usa **DM Mono** para código. Temas do VS Code não definem fontes, então configure-a à parte depois de instalá-la:

```json
{
  "editor.fontFamily": "'DM Mono', monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 22
}
```

## Desenvolvimento

As cores ficam todas em `src/palette.mjs`. Os arquivos de `themes/` são gerados a partir dela; não edite os JSONs à mão.

```bash
npm run build     # gera themes/*.json e confere o contraste (falha abaixo de 4.5:1)
npm run icon      # gera images/icon.png a partir de images/icon.svg (requer rsvg-convert)
npm run package   # gera o .vsix
npm run publish   # publica no Marketplace
```

Para testar, abra a pasta no VS Code e pressione `F5`. Uma janela nova abre com os arquivos de `samples/`; escolha o tema por **Preferences: Color Theme**. Depois de mudar a paleta, rode `npm run build` e recarregue essa janela (`Developer: Reload Window`).

## Licença

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.pt-br). Você pode instalar e usar o tema à vontade, inclusive no trabalho, e compartilhá-lo sem alterações e com o crédito ao balta. Não é permitido vendê-lo nem distribuir versões modificadas. Ajustes pessoais pelas configurações do VS Code (`workbench.colorCustomizations`) continuam livres. O nome e o logotipo do balta não fazem parte da licença. Texto completo em [LICENSE](LICENSE).
