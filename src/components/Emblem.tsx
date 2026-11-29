// Емблема ІПСА. Є дві версії: темна (для темної теми) і світла (для світлої).
// Яка з них видна, вирішують стилі: див. «Емблема» в layout.css.

type Props = {
  className?: string;
  size: number; // розмір у пікселях (емблема квадратна)
  alt?: string;
};

export default function Emblem({ className = "", size, alt = "" }: Props) {
  return (
    <>
      <img className={className + " emblem-dark"} src="/images/emblem-dark.svg" alt={alt} width={size} height={size} />
      <img className={className + " emblem-light"} src="/images/emblem-light.svg" alt={alt} width={size} height={size} />
    </>
  );
}
