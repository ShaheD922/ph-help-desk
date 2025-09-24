import { useEffect, useState } from "react";
import Toggles_Btns from "./Toggles_Btns";
import CountBox from "./CountBox";
import Container from "./Container";
import Card from "./Card";

const IssuesManagement = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState("All");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPromise
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Data fetch error:", err);
        setLoading(false);
      });
  }, [fetchPromise]);

  const filteredData =
    toggleStatus === "All"
      ? data
      : data.filter((element) => element.status === toggleStatus);

  if (loading) {
    return <h2 className="text-center text-2xl font-bold">Loading...</h2>;
  }

  return (
    <div>
      {/* Count Box */}
      <CountBox data={data} />

      {/* Toggle buttons */}
      <Toggles_Btns
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      />

      {/* Cards */}
      <Container>
        {filteredData.length === 0 ? (
          <h2 className="font-bold text-[35px] text-center mb-9 text-purple-500">
            No Data
          </h2>
        ) : (
          <div className="grid grid-cols-3 gap-[12px] mb-6">
            {filteredData.map((issue, ind) => (
              <Card key={ind} issue={issue} data={data} setData={setData} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
};

export default IssuesManagement;
