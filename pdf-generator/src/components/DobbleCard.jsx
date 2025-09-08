import "./DobbleCard.css";

function DobbleCard({ cardIcons }) {
  const returnTop = (i) => {
    if (i === 0) return "1.8cm";
    return `${3 * Math.sin((i * 2 * Math.PI) / 7) + 1.8}cm`;
  };

  const returnLeft = (i) => {
    if (i === 0) return "1.8cm";
    return `${3 * Math.cos((i * 2 * Math.PI) / 7) + 1.8}cm`;
  };
  return (
    <div className="dobble-card-container">
      <div className="card-container">
        {cardIcons.map((icon, i) => {
          const rotation = `${Math.random()}turn`;
          const width = `${1.4 * (Math.random() / 2 + 1)}cm`;
          const top = returnTop(i);
          const left = returnLeft(i);

          return (
            <div
              key={i}
              className="icon-container"
              style={{
                top,
                left,
                width,
                transform: `rotate(${rotation})`,
              }}
            >
              <img src={icon} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DobbleCard;
