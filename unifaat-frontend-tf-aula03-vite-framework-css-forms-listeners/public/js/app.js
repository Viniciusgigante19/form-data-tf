document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#cadastro");
  const nome = document.querySelector("#nome");
  const categoria = document.querySelector("#categoria");
  const aceito = document.querySelector("#aceito");
  const arquivo = document.querySelector("#arquivo");

  const pNome = document.querySelector("#p-nome");
  const pCategoria = document.querySelector("#p-categoria");
  const pAceito = document.querySelector("#p-aceito");
  const pArquivo = document.querySelector("#p-arquivo");

  nome.addEventListener("input", () => {
    pNome.textContent = nome.value || "—";
  });

  categoria.addEventListener("change", () => {
    pCategoria.textContent = categoria.value || "—";
  });

  aceito.addEventListener("change", () => {
    pAceito.textContent = aceito.checked ? "sim" : "não";
  });

  arquivo.addEventListener("change", () => {
    const file = arquivo.files[0];
    pArquivo.textContent = file ? file.name : "nenhum";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    console.log(Object.fromEntries(formData.entries()));
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }
  });
});
