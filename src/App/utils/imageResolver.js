
const imageContext = require.context(
  "../../../assets/imagens",
  false,
  /\.(webp|png)$/i
);

export function getLocalImage(imagePath) {
  if (!imagePath) return null;

  const fileName = String(imagePath).split("/").pop();

  try {
    return imageContext(`./${fileName}`);
  } catch (error) {
    console.warn(`Imagem não encontrada: ${fileName}`);
    return null;
  }
}
