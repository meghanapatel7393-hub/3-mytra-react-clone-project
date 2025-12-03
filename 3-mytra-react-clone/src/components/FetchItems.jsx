import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusSliceActions } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;
    const controller = new AbortController();
    const signal = controller.signal;
    dispatch(fetchStatusSliceActions.markFetchingStarted());

    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then((data) => {
        const items = data.items;
        // console.log(items);
        dispatch(itemsActions.addInitialItems(items));
        dispatch(fetchStatusSliceActions.markFetchDone());
        dispatch(fetchStatusSliceActions.markFetchingFinished());
      });

    return () => {
      controller.abort("User navigated away");
    };
  }, [fetchStatus]);

  return <div></div>;
};

export default FetchItems;
