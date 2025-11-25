function setLoading(isLoading) {
  const btnSpan = document.querySelector("#generate-btn");
  if (isLoading) {
    btnSpan.innerHTML = "Gerando Background...";
  } else {
    btnSpan.innerHTML = "Gerar Background Mágico";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form-group");
  const textArea = document.querySelector("#description");
  const htmlCode = document.querySelector("#html-code");
  const cssCode = document.querySelector("#css-code");
  const preview = document.querySelector("#preview-section");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const description = textArea.value.trim();

    if (!description) {
      alert("Por favor, insira uma descrição válida.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://devcarladias.app.n8n.cloud/webhook/gerador-de-background",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ description }),
        }
      );

      const data = await response.json();
      htmlCode.textContent = data.code || "";
      cssCode.textContent = data.style || "";

      preview.style.display = "block";
      preview.innerHTML = data.code || "";

      let styleTag = document.getElementById("dynamic-style");
      if (styleTag) styleTag.remove();

      if (data.style) {
        styleTag = document.createElement("style");
        styleTag.id = "dynamic-style";
        styleTag.textContent = data.style;
        document.head.appendChild(styleTag);
      }
    } catch (error) {
      console.error("Erro ao gerar o background:", error);
      htmlCode.textContent = "Não foi possível gerar o background.";
      cssCode.textContent = "Não foi possível gerar o background.";
      preview.style.display = "";
    } finally {
      setLoading(false);
    }
  });
});
