import { useState } from "react";
import "./Country.css";
const Country = ({ country ,handelVisitedCountry,handleVisitedFlags}) => {
  //   console.log(country.cca3.cca3);
  const languages = country.languages.languages;
  const firstValue = Object.values(languages)[0];
  const [visited, setVisited]=useState(false)
  const handelVisited =()=>{
    setVisited(!visited);
    handelVisitedCountry(country)
    handleVisitedFlags(country.flags.flags.png)
  }

  return (
    <div className={`country-card ${visited && 'country-visited'}`}>
      <div>
        <img
          className="country-flag"
          src={country.flags.flags.png}
          alt={country.flags.flags.alt}
        />
        <div className="country-info">
          <h3>Name: {country.name.common}</h3>
          <h4>Population: {country.population.population} </h4>
          <h4>
            Area: {country.area.area}
           
              <p>
                {country.area.area > 100000 ? "Big Country" : "Small Country"}
              </p>
           
          </h4>
          <p>Languages: {firstValue}</p>
          <button className="btn" onClick={handelVisited}>{visited? "Visited":"Not Visited"}</button>
        </div>
      </div>
    </div>
  );
};

export default Country;
