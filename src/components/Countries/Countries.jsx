import { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';


const Countries = ({countriesPromise}) => {
    
    const [visitedCountries,setVisitedCountries]=useState([]);
    const [visitedFlags,setVisitedFlags] = useState([]);

    const handleVisitedCountries = (country) =>{
        const newVisitedCountries = [...visitedCountries,country];
        setVisitedCountries(newVisitedCountries);
    }

    const handleVisitedFlags = (flag) =>{
        const newFlags = [...visitedFlags , flag]
        setVisitedFlags(newFlags);
        console.log(newFlags);
        
        
    }


    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    
    return (
        <div>
            
            <div className="section-title-wrapper">
                <h1>This is React Countries</h1>
                <h2>Total Country Visited:{visitedCountries.length}</h2>
                <ol>
                    {
                        visitedCountries.map(country => <li>{country.name.common}</li>)
                    }
                </ol>

                <h2>Total Country Flags Visited:{visitedFlags.length}</h2>
                <div className="country-flags-items">
                    {
                        visitedFlags.map(flag => <img  src={flag}></img>)
                    }
                </div>
            </div>
            <div className="countries">
                {
                    countries.map(country => <Country key ={country.cca3} country={country} handleVisitedCountries={handleVisitedCountries} handleVisitedFlags={handleVisitedFlags}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;



/**
 * 1. inline css (style object)
 * 2.
 */