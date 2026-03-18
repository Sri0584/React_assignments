import { useState } from "react";
import useFetch from "../hooks/useFetch";

const headers = [
  "Mission Name",
  "Launch Date",
  "Rocket Name",
  "Launch Site",
  "Launch Success/Failure",
];

const FetchTableData = () => {
      const [pageNum, setPageNum] = useState(0);
  const { data, error, loading } = useFetch(pageNum);

  const dateFormat = (dt) => {
    return new Date(dt * 1000).toDateString();
  };
  const handlePreviousPage = () => {
    setPageNum((prev) => prev - 10);
  };
  const handleNextPage = () => {
    setPageNum((prev) => prev + 10);
  };
  return (<>
     <div>FetchTableData</div>
     {error && <p>{error?.message ? error.message : error}</p>}
      {loading && <p>Loading..</p>}
      <table className="mission-container">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th> // ✅ Correct: th directly in tr
            ))}
          </tr>
        </thead>

        <tbody>
          {data &&
            data.map((item) => (
              <tr key={item.mission_name}>
                <td>{item.mission_name}</td>
                <td>{dateFormat(item?.launch_date_unix)}</td>
                <td>{item.rocket.rocket_name}</td>
                <td>{item.launch_site?.site_name_long}</td>
                <td>{item.launch_success ? "true" : "false"}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="pagination">
        <button onClick={handlePreviousPage} disabled={pageNum === 0}>
          Previous
        </button>
        <button onClick={handleNextPage}>Next</button>
      </div>
      </>
   
  )
}

export default FetchTableData