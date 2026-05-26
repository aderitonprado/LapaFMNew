import { Dimensions, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Base de tela padrão para cálculo de proporção (ex: iPhone 11 / Moto G moderno)
const mockupWidth = 375; 

// Escala horizontal estrita para larguras, margens e paddings
export const scale = (size) => (SCREEN_WIDTH / mockupWidth) * size;

// Escala moderada para impedir que fontes e ícones sumam em telas muito pequenas
export const moderateScale = (size, factor = 0.5) => {
  return size + (scale(size) - size) * factor;
};

// Normalização matemática de fontes baseada na densidade física de pixels (PPI) do visor
export const normalizeFont = (size) => {
  const newSize = moderateScale(size, 0.4);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Validação em tempo de execução se a tela possui largura crítica (compacta)
export const isCompactDevice = SCREEN_WIDTH < 370;

export { SCREEN_WIDTH, SCREEN_HEIGHT };