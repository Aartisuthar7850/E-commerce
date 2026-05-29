import { useState, useEffect } from "react";
import axios from "axios";

const UseApi = (url) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(url);

        setData(res.data);

        console.log("API DATA:", res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [url]);

  return { data };
};

export default UseApi;