import BagSummary from "../components/BagSummary";
import "../Bag.css";
import BagItem from "../components/BagItem";
import { useSelector } from "react-redux";
const Bag = () => {
  const bagItems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  const finalItems = items.filter((item) => bagItems.includes(item.id));
  // or
  // const finalItems = items.filter((item) => bagItems.indexOf(item.id) >= 0);

  return (
    <>
      <main>
        <div className="bag-page">
          <div className="bag-items-container">
            {finalItems.map((item) => (
              <BagItem key={item.id} item={item} />
            ))}
          </div>

          <BagSummary />
          {/* <div className="bag-summary"></div> */}
        </div>
      </main>
    </>
  );
};

export default Bag;
