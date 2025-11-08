import React from "react";

const Modal = ({ person, homeworld, loading, onClose }) => {
  if (!person) return null;
 const imgUrl = `https://picsum.photos/200?random=${person.name}`;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 md:p-0 p-6 ">
      <div className="group bg-white p-6  md:w-4/5 lg:w-96 md:p-6 rounded-xl w-96 relative  bg-[radial-gradient(circle,_rgba(238,174,202,1)_0%,_rgba(148,187,233,1)_100%)]">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl font-bold"
        >
          ×
        </button>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div >
              <img
                      src={imgUrl}
                      alt={person.name}
                     
                      className="rounded-lg mb-2 mx-auto md:w-[70%] lg:w-[80%] "
                    />
            <h2 className=" text-xl text-gray-900 font-bold mb-2 text-center md:my-5 lg:my-2 md:text-[38px] lg:text-xl">{person.name}</h2>
           <ul className="list-disc space-y-1 ml-5 md:text-lg lg:text-sm text-sm">
  <li><b>Height:</b> {(person.height / 100).toFixed(2)} m</li>
  <li><b>Mass:</b> {person.mass} kg</li>
  <li>
    <b>Date Added:</b>{" "}
    {new Date(person.created).toLocaleDateString("en-GB")}
  </li>
  <li><b>Number of films:</b> {person.films.length}</li>
  <li><b>Birth Year:</b> {person.birth_year}</li>
</ul>

            {homeworld && (
              <div className="mt-2 p-2 shadow-md rounded-lg bg-blue-200 group-hover:scale-105 transition-transform duration-300">
                <h3 className="font-bold text-base text-gray-900 md:text-3xl lg:text-lg">Homeworld:</h3>
               <ul className="space-y-1 md:text-lg lg:text-sm text-sm ">
  <li><b>Name:</b> {homeworld.name}</li>
  <li><b>Terrain:</b> {homeworld.terrain}</li>
  <li><b>Climate:</b> {homeworld.climate}</li>
  <li><b>Population:</b> {homeworld.population}</li>
</ul>

              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
