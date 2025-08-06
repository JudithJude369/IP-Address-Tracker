import bgImgMobile from "@/assets/images/pattern-bg-mobile.png";
import bgImgDesktop from "@/assets/images/pattern-bg-desktop.png";
import FormInput from "@/components/FormInput";
import Map from "./components/Map";
import Details from "./components/Details";
import { useEffect, useState } from "react";
import Loading from "./components/Loading";

const App = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isValid, setIsValid] = useState(null);

  const fetchData = async () => {
    const url = `https://free.freeipapi.com/api/json/${searchTerm}`;
    try {
      const response = await fetch(url);
      if (!response) {
        setIsError(true);
        setIsLoading(false);
        return;
      }
      const data = await response.json();
      console.log(data);
      setData(data);
    } catch (error) {
      setIsError(true);
      console.log(error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [searchTerm]);

  if (isLoading) {
    return <Loading />;
  }
  if (isError) {
    return (
      <h2 style={{ textAlign: "center", margin: "5rem auto" }}>
        There was an error...
      </h2>
    );
  }

  const ipRegex =
    /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.trim() === "") {
      setIsValid(null);
    } else {
      setIsValid(ipRegex.test(value.trim()));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <main>
      <h1 className="title">IP Address Tracker </h1>
      <div>
        <img src={bgImgMobile} alt="" className="imgMobile" />
        <img src={bgImgDesktop} alt="" className="imgDesktop" />
      </div>
      <FormInput
        searchTerm={searchTerm}
        handleSubmit={handleSubmit}
        handleChange={handleChange}
        isValid={isValid}
      />
      <Details data={data} />
      <Map data={data} />
    </main>
  );
};

export default App;
