import "./AvatarCluster.css";

export default function AvatarCluster({ avatars, variant = "hero" }) {
  return (
    <div className={`avatar-cluster avatar-cluster--${variant}`} aria-hidden="true">
      {avatars.map((a) => (
        <img
          key={a.id}
          src={a.img}
          alt=""
          loading="lazy"
          className={`avatar-cluster__item avatar-cluster__item--${a.size}`}
          style={{ top: a.top, left: a.left }}
        />
      ))}
    </div>
  );
}
