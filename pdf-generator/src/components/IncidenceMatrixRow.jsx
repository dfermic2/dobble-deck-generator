function IncidenceMatrixRow({ matrixValues }) {
  return (
    <div>
      {console.log("ROW: ", matrixValues)}
      {matrixValues.map((value, i) => {
        return (
          <div key={i}>
            <p>{value}</p>
          </div>
        );
      })}
    </div>
  );
}

export default IncidenceMatrixRow;
