// Tokens do design system do balta (design/design.md).
// Fonte única das cores dos dois temas: altere aqui e rode `npm run build`.

export const scale = {
  brand: {
    25: "#F7F5FF", 50: "#F1EDFF", 100: "#E3DBFF", 200: "#C1B0FF", 300: "#7746FF",
    400: "#6236E0", 500: "#4F28C2", 600: "#3E1E9E", 700: "#2E167A", 800: "#1F0E54", 900: "#110730",
  },
  secondary: {
    25: "#F5F9FF", 50: "#EDF5FF", 100: "#D9EBFF", 200: "#B2D5FF", 300: "#59A5FF",
    400: "#468EE6", 500: "#3577CC", 600: "#265FB3", 700: "#1A4999", 800: "#103480", 900: "#08204D",
  },
  complementary: {
    25: "#FFF9F6", 50: "#FFF3ED", 100: "#FFE6D9", 200: "#FFDCC8", 300: "#FFD2B9",
    400: "#E6B495", 500: "#CC9874", 600: "#A67859", 700: "#8C6246", 800: "#664632", 900: "#332218",
  },
  neutral: {
    25: "#F8F8F8", 50: "#F8F8F8", 100: "#EBEBEF", 200: "#D1D1DB", 300: "#A9A9BC",
    400: "#8A8AA3", 500: "#6C6C89", 600: "#55556D", 700: "#3F3F50", 800: "#282833", 900: "#121217",
  },
};

// Tokens semânticos de cada tema, como na tabela "Papel | Claro | Escuro".
export const light = {
  type: "light",
  background: "#FFFFFF",
  backgroundAlt: "#F8F8F8",
  elevation: "#FFFFFF",
  foreground: "#282833",
  foregroundStrong: "#121217",
  foregroundSubtle: "#0E0E11A3",
  border: "#EBEBEF",
  borderAction: "#D1D1DB",
  primary: "#7746FF",
  primaryHover: "#6236E0",
  primaryPressed: "#4F28C2",
  onPrimary: "#F8F8F8",
  secondary: "#59A5FF",
  destructive: "#D82C0D",
  success: "#30A94C",
  warning: "#F18D13",
  shadow: "#191F2914",
  chart: ["#4F28C2", "#1D7AFC", "#CD519D", "#1C9BA9", "#F18D13", "#5C9800"],
};

export const dark = {
  type: "dark",
  background: "#121217",
  backgroundAlt: "#0E0E11",
  // #6C6C89 a 8% sobre #121217, a superfície elevada do tema escuro.
  elevation: "#17171F",
  foreground: "#F8F8F8",
  foregroundStrong: "#FFFFFF",
  foregroundSubtle: "#FFFFFFA3",
  border: "#282833",
  borderAction: "#3F3F50",
  primary: "#7746FF",
  primaryHover: "#C1B0FF",
  primaryPressed: "#E3DBFF",
  onPrimary: "#F8F8F8",
  secondary: "#59A5FF",
  destructive: "#E5614F",
  success: "#49CC68",
  warning: "#F3A74F",
  shadow: "#191F2933",
  chart: ["#7746FF", "#539AFD", "#D577B1", "#37B4C3", "#F3A74F", "#A9E34B"],
};

// Cores de sintaxe. Saem das escalas e das séries de gráfico do design system.
// No tema claro, as séries magenta, teal, âmbar e lima não chegam a 4.5:1 sobre
// branco; usamos versões mais escuras do mesmo tom (marcadas como "derivada").
export const syntax = {
  dark: {
    text: "#F8F8F8",
    comment: scale.neutral[400],       // #8A8AA3
    punctuation: scale.neutral[300],   // #A9A9BC
    keyword: scale.brand[200],         // #C1B0FF
    storage: scale.brand[200],
    string: scale.complementary[300],  // #FFD2B9
    escape: dark.chart[5],             // #A9E34B
    regex: dark.chart[5],
    number: dark.chart[4],             // #F3A74F
    constant: dark.chart[4],
    function: scale.secondary[300],    // #59A5FF
    type: dark.chart[3],               // #37B4C3
    property: scale.secondary[200],    // #B2D5FF
    parameter: scale.complementary[200],
    tag: dark.chart[2],                // #D577B1
    attribute: dark.chart[4],
    heading: scale.brand[200],
    link: scale.secondary[300],
    invalid: dark.destructive,
  },
  light: {
    text: "#282833",
    comment: scale.neutral[500],       // #6C6C89
    punctuation: scale.neutral[600],   // #55556D
    keyword: scale.brand[300],         // #7746FF
    storage: scale.brand[300],
    string: scale.complementary[700],  // #8C6246
    escape: "#4A7A00",                 // lima (derivada de #5C9800)
    regex: "#4A7A00",
    number: "#A85800",                 // âmbar (derivada de #F18D13)
    constant: "#A85800",
    function: scale.secondary[600],    // #265FB3
    type: "#137480",                   // teal (derivada de #1C9BA9)
    property: scale.secondary[700],    // #1A4999
    parameter: scale.complementary[800],
    tag: "#A8337C",                    // magenta (derivada de #CD519D)
    attribute: "#A85800",
    heading: scale.brand[500],
    link: scale.secondary[600],
    invalid: light.destructive,
  },
};
