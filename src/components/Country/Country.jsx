import { useState } from 'react';
import './Country.css';

const Country = ({country,handleVisitedCountries,handleVisitedFlags}) => {
    const [visited,setVisited] = useState(false);
    const handleVisited = ()=>{

        // first System
        // if(visited){
        //     setVisited(false);
        // }else{
        //     setVisited(true);
        // }

        // second System
        // setVisited(visited ? false: true);

        // third System
        setVisited(!visited);
        handleVisitedCountries(country);
        
    }
    
    return (
        <div className = {`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <span>{country.name.official}</span>
            <h1>{country.name.common}</h1>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 30000 ? "Big Country" : "Small Country"}
            </p>
            <button onClick={handleVisited}>
                {
                    visited ? "Visited" : "Not Visited"
                }
            </button>
            <button onClick={()=>{handleVisitedFlags(country.flags.flags.png)}}>Add Flags</button>
        </div>
    );
};

export default Country;