# Tic Tac Toe by AI Society

Juego clásico de Tic Tac Toe (Gato) con diseño minimalista futurista, utilizando la identidad visual de AI Society.

## 🎮 Características

- ✅ Tablero 3x3 interactivo
- ✅ 2 jugadores en la misma pantalla (turnos alternados)
- ✅ Detección automática de ganador y empates
- ✅ Sistema de puntuación persistente (localStorage)
- ✅ Historial de últimas 5 partidas
- ✅ Animaciones suaves (aparición de X/O, línea ganadora)
- ✅ Diseño responsive (mobile-first)
- ✅ Colores AI Society (Synapse, Lilac, Algo Black, Interface)
- ✅ Tipografía Montserrat

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **TypeScript:** Strict mode
- **Styling:** Tailwind CSS v4
- **Font:** Montserrat (Google Fonts via next/font)
- **Storage:** localStorage API

## 📂 Estructura

```
tic-tac-toe-test/
├── app/
│   ├── layout.tsx          # Root layout con Montserrat
│   ├── page.tsx            # Página principal del juego
│   └── globals.css         # Estilos globales + animaciones
├── components/
│   ├── Board.tsx           # Tablero 3x3
│   ├── Cell.tsx            # Celda individual
│   ├── ScorePanel.tsx      # Panel de puntuación
│   ├── PlayerIndicator.tsx # Indicador de turno
│   ├── WinnerBanner.tsx    # Modal de victoria
│   ├── GameHistory.tsx     # Historial de partidas
│   └── Controls.tsx        # Botones de control
├── lib/
│   ├── gameLogic.ts        # Lógica del juego
│   └── storage.ts          # Helpers de localStorage
└── types/
    └── game.ts             # TypeScript types
```

## 🎨 Paleta de Colores

- **Synapse** (#764FF9): Jugador 1 (X), botones primarios
- **Lilac** (#B19BFC): Jugador 2 (O), acentos secundarios
- **Algo Black** (#0E0628): Fondo principal, texto
- **Interface** (#F8F8F8): Cards, texto sobre oscuro

## 🏃 Comandos

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Servidor de producción
npm start
```

## 📝 Cómo Jugar

1. El juego alterna automáticamente entre Jugador 1 (X) y Jugador 2 (O)
2. Click en una celda vacía para colocar tu símbolo
3. Gana el primer jugador que logre 3 en línea (horizontal, vertical o diagonal)
4. La puntuación se guarda automáticamente en tu navegador
5. Usa "Reiniciar Partida" para comenzar una nueva ronda
6. Usa "Resetear Puntuación" para limpiar el historial completo

## 🚢 Deploy

Este proyecto está listo para deployarse en Vercel:

```bash
vercel
```

O conecta el repositorio directamente en [vercel.com](https://vercel.com)

---

**Construido con 💻 por Dev | Diseñado por Arq | AI Society**
