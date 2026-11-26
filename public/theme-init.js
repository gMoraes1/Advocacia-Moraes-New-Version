// Aplica o tema salvo antes da primeira pintura, para o modo escuro não piscar claro.
// A chave é a mesma usada por src/components/ThemeToggle/ThemeToggle.tsx.
try {
  if (localStorage.getItem("advocacia.theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch (error) { /* armazenamento indisponível: fica no tema claro */ }
