import React from 'react';

const PersonCard = (props) => {
  const deletethis = async (id) => {
    const response = await fetch(`http://localhost:5000/api/missingpeople/deleteperson/${id}`, {
      method: 'DELETE',
    });

    const json = await response.json();
    console.log(json);
    console.log(id);
    const responsestatus = response.status;
    if (responsestatus === 200) {
      alert(`Person with Aadhaar number ${id} deleted successfully`);
    }

    const newcases = props.totalcases.filter(
      (noteelement) => noteelement.adhaar_number !== id
    );
    props.changecase(newcases);
  };

  return (
    <div className="mx-20 my-4 grid font-sans">
      <div className="flex flex-row rounded-lg border border-gray-300 bg-white p-6 shadow-sm">
        {/* Avatar */}
        <div className="relative">
          <img
            className="w-40 h-40 rounded-md object-cover"
            src={props.image}
            alt="User"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col px-6 text-gray-800">
          {/* Name and Gender */}
          <div className="flex items-center h-8 space-x-4">
            <h2 className="text-lg font-bold uppercase">{props.name}</h2>
            <span className="text-base font-medium text-gray-700">{props.gender}</span>
          </div>

          {/* Aadhaar, Address, Email */}
          <div className="my-2 flex flex-col space-y-1 text-sm text-gray-600">
            <div className="flex items-center">
              <span className="mr-2">🆔</span>
              {props.adhaar}
            </div>
            <div className="flex items-center">
              <span className="mr-2">📍</span>
              {props.address}
            </div>
            <div className="flex items-center">
              <span className="mr-2">📧</span>
              {props.email}
            </div>
          </div>

          {/* Info Cards */}
          <div className="mt-4 flex space-x-5">
            {/* Missing Date */}
            <div className="flex h-20 w-40 flex-col items-center justify-center rounded-md border border-dashed border-gray-300">
              <div className="flex items-center justify-center">
                <img
                  src="https://img.icons8.com/material-outlined/24/000000/calendar-13.png"
                  width="20px"
                  alt="calendar"
                />
                <span className="ml-2 font-semibold">{props.date}</span>
              </div>
              <div className="mt-1 text-sm text-gray-600">Missing From</div>
            </div>

            {/* Height */}
            <div className="flex h-20 w-40 flex-col items-center justify-center rounded-md border border-dashed border-gray-300">
              <div className="flex items-center justify-center">
                <img
                  src="https://img.icons8.com/external-outline-agus-raharjo/64/000000/external-height-healthcare-outline-agus-raharjo.png"
                  width="30px"
                  alt="height"
                />
                <span className="ml-2 font-semibold">{props.height}</span>
              </div>
              <div className="mt-1 text-sm text-gray-600">Height</div>
            </div>

            {/* Identification */}
            <div className="flex h-20 w-40 flex-col items-center justify-center rounded-md border border-dashed border-gray-300">
              <div className="flex items-center justify-center">
                <img
                  src="https://img.icons8.com/external-parzival-1997-detailed-outline-parzival-1997/64/000000/external-identification-touchless-society-parzival-1997-detailed-outline-parzival-1997.png"
                  width="30px"
                  alt="id"
                />
                <span className="ml-2 font-semibold">{props.identification}</span>
              </div>
              <div className="mt-1 text-sm text-gray-600">Identification</div>
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <div className="ml-auto flex flex-col items-end">
          <button
            className="rounded-md bg-blue-500 px-4 py-2 text-white transition-all hover:bg-blue-600"
            onClick={() => {
              deletethis(props.adhaar);
            }}
          >
            Delete case
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonCard;
