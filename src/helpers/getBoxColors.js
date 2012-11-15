import { QUICK_BOXES } from "../constants/quickBoxes";

export function getBoxColors(boxId) {
  return QUICK_BOXES.find((box) => box.id === boxId).colors;
}
