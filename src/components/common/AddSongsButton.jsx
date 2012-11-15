import { PRESSABLE } from "../../helpers/touchStyles";

export function AddSongsButton({ onFiles, className, children }) {
  return (
    <label className={`cursor-pointer ${PRESSABLE} ${className}`}>
      {children}
      <input
        type="file"
        accept="audio/*"
        multiple
        className="hidden"
        onChange={(e) => {
          onFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </label>
  );
}
