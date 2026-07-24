import { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";
const Countries = ({ countriesData }) => {
  const countries = use(countriesData).countries;
  const [visitedCountry, setVisitedCountry] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  const handelVisitedCountry = (country) => {
    const countrythatVisited = {};
    // console.log(country.name.common)
    countrythatVisited.name = country.name.common;
    setVisitedCountry((prev) => {
      const update = [...prev, countrythatVisited];
      console.log(update);
      return update;
    });
  };
  const handleVisitedFlags = (flags) => {
    const newFlags = [...visitedFlags, flags];
    setVisitedFlags(newFlags);
  };

  return (
    <div className="countryCard">
      <h2>Total Number of the Countries: {countries.length} </h2>
      <h3>Total Visited Countries:{visitedCountry.length} </h3>
      <div>
        <h4>Visited Country's Falgs: </h4>
        <div className="flags-container">
          {visitedFlags.map((flag, index) => (
            <img className="visitedFlags" key={index} src={flag}></img>
          ))}
        </div>
      </div>

      <div className="gridStyle">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handelVisitedCountry={handelVisitedCountry}
            handleVisitedFlags={handleVisitedFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
