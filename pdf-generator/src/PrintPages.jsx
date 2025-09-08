import DobbleCard from "./components/DobbleCard";
import { deck } from "./data/deck";

function PrintPages() {
  let backgroundIndex = 1;
  return (
    <div className="print-page-container">
      <div className="back angles"></div>
      <div className="back angles"></div>
      {deck.map((card, i) => {
        let showDoubleGap = false;
        let backgroundStyle = "";

        if (i > 1 && (i % 6 === 0 || (i - 1) % 6 === 0)) showDoubleGap = true;
        if (showDoubleGap) {
          if (backgroundIndex % 3 === 0 || backgroundIndex % 3 === 0.5) {
            backgroundStyle = "back stripes";
          } else if (backgroundIndex % 2 === 0 || backgroundIndex % 2 === 0.5) {
            backgroundStyle = "back angles";
          } else if (backgroundIndex % 1 === 0 || backgroundIndex % 1 === 0.5) {
            backgroundStyle = "back squares";
          }
          backgroundIndex = backgroundIndex + 0.5;
        }
        return (
          <div key={i} className="card-component-container">
            <div className="blankSpace"></div>
            {showDoubleGap && <div className={backgroundStyle}></div>}
            {showDoubleGap && <div className="blankSpace"></div>}
            <div className="card-component">
              <DobbleCard cardIcons={card} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PrintPages;
