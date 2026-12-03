import "./Avatar.css";

interface AvatarProps {
  initialen: string;
  naam?: string;
}

export default function Avatar({ initialen, naam }: AvatarProps) {
  return (
    <span className="avatar text-body-bold" role={naam ? "img" : undefined} aria-label={naam}>
      <span aria-hidden={naam ? true : undefined}>{initialen}</span>
    </span>
  );
}
