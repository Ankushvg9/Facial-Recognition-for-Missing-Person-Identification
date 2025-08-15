import React, { useEffect, useState } from 'react';
import Missingcard from './Missingcard';
import './MissingList.css';
import './Searchcss.css';
import locationimg from './Locationnew.png';

const MissingList = () => {
  const [location, setLocation] = useState([]);
  const [text, setText] = useState('');
  const [current, setCurrent] = useState('');

  const handleInput = (e) => {
    if (e.target.value === '') {
      setText('');
    }
    setCurrent(e.target.value);
  };

  const handleClick = () => {
    setText(current.trim());
  };

  const getData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/foundlocation/getalllocations');
      const data = await response.json();
      console.log(data);
      setLocation(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className='missingloc'>
      <div className='headerlist text-4xl'>
        <div className='subheadinglist'>
          <div>Tracked Locations</div>
          <img src={locationimg} alt="Location" width="50px" />
        </div>
      </div>

      <div className='input-group'>
        <div className='search-bar'>
          <input
            type='search'
            placeholder='Search location by Aadhaar'
            name='search'
            pattern='.*\S.*'
            required
            onChange={handleInput}
            value={current}
          />
          <button className='search-btn' onClick={handleClick} disabled={!current.trim()} />
        </div>
      </div>

      <div className='contentlist'>
        {location.length === 0 && (
          <p style={{ color: 'white', fontSize: '1.2rem' }}>No data found</p>
        )}
        {location.map((element) => {
          const adhaar = element.adhaar_number || 'Not Provided';
          const key = `${adhaar}_${element.date}`;

          if (text === '') {
            return (
              <Missingcard
                key={key}
                name={element.name}
                adhaar={adhaar}
                date={element.date}
                region={element.location?.region}
                latitude={element.location?.latitude}
                longitude={element.location?.longitude}
                country={element.location?.country}
                state={element.location?.city}
              />
            );
          } else if (element.adhaar_number === text) {
            return (
              <Missingcard
                key={key}
                name={element.name}
                adhaar={adhaar}
                date={element.date}
                region={element.location?.region}
                latitude={element.location?.latitude}
                longitude={element.location?.longitude}
                country={element.location?.country}
                state={element.location?.city}
              />
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default MissingList;
