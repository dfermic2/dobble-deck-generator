import DobbleCard from "./components/DobbleCard";
import { deck } from "./data/deck";

function PrintPages() {
  let backgroundIndex = 1;
  return (
    <div className="print-page-container">
      {deck.map((card, i) => {
        return (
          <div key={i} className="card-component-container">
            <DobbleCard cardIcons={card} />
          </div>
        );
      })}
    </div>
  );
}

export default PrintPages;
