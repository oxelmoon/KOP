import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pipeline operator (|>) — пропозиція TC39 на Stage 2, браузери її ще не підтримують.
const pipelineOperator = [
  "@babel/plugin-proposal-pipeline-operator",
  { proposal: "hack", topicToken: "%" },
];

export default defineConfig({
  plugins: [
    react({
      // Експериментальний синтаксис дозволено лише в коді сторінки про сертифікацію.
      babel: (id) => ({
        plugins: id.includes("/src/certification/") ? [pipelineOperator] : [],
      }),
    }),
  ],
  // Сканер залежностей не розуміє |>, тому шукає їх лише в коді гри.
  optimizeDeps: { entries: ["index.html"] },
  build: {
    rollupOptions: { input: ["index.html", "certification.html"] },
  },
});
