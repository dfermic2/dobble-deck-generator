import { incidenceMatrix } from "../data/incidenceMatrix";
import IncidenceMatrixRow from "./IncidenceMatrixRow";

function IncidenceMatrix() {
  return (
    <div>
      <p>Matrica incidencije</p>
      {incidenceMatrix.map((row, i) => {
        <div key={i}>
          <IncidenceMatrixRow matrixValues={row} />
        </div>;
      })}
      {/* {incidenceMatrix.map((row, i) => {
        return (
          <div key={i}>
            {row.map((e) => {
              <p>{e} </p>;
            })}
            <br />
          </div>
        );
      })} */}
    </div>
  );
}

export default IncidenceMatrix;
