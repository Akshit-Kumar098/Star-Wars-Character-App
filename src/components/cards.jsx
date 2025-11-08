import React, { useEffect, useState } from "react";
import { speciesColors } from './speciesColors';
import { fetchPeopleByPage, fetchAllSpecies } from '../api/swapi';
import Modal from "./modal";
const Cards = () => {
  const [people, setPeople] = useState([]);
  const [species, setSpecies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [homeworld, setHomeworld] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    fetchAllSpecies()
      .then(setSpecies)
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const fetchPeople = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchPeopleByPage(page);
        setPeople(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchPeople();
  }, [page]);

  const getBgColor = (person) => {
    if (person.species && person.species.length > 0) {
      const speciesUrl = person.species[0];
      const speciesObj = species.find((s) => s.url === speciesUrl);
      return speciesObj
        ? speciesColors[speciesObj.name] || speciesColors.default
        : speciesColors.default;
    }
    return speciesColors.Human;
  };


  const openModal = async (person) => {
    setSelectedPerson(person);
    setModalLoading(true);

    try {
      if (person.homeworld) {
        const res = await fetch(person.homeworld);
        const data = await res.json();
        setHomeworld(data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedPerson(null);
    setHomeworld(null);
  };

  return (
    <div className="py-20">
      <div className="container mx-auto min-h-screen">
        {error && (
          <p className="text-red-100">
            {error} <button onClick={() => fetchPeopleByPage(page)}>Retry</button>
          </p>
        )}

        {loading && <p>Loading...</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:p-4 p-4">
            {people.map((person) => {
              const imgUrl = `https://picsum.photos/200?random=${person.name}`;
              const bgColor = getBgColor(person);

              return (
                <div
                  key={person.name}
                  className="flex items-center justify-center shadow-lg p-6 rounded-2xl hover:cursor-pointer"
                  style={{ backgroundColor: bgColor }}
                  onClick={() => openModal(person)}
                >
                  <div className="w-full">
                    <img
                      src={imgUrl}
                      alt={person.name}
                      width={120}
                      height={120}
                      className="rounded-lg mb-2 w-full transition-transform duration-300  hover:scale-105  hover:shadow-lg"
                    />
                    <h1 className="text-2xl font-bold text-center">{person.name}</h1>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-16 text-center text-2xl text-semi-bold " >
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1 || loading}
            className=" bg-purple-200 py-2  px-4 rounded-lg shadow-md"
          >
            Prev
          </button>

          <span style={{ margin: "0 10px" }}>Page: {page}</span>

          <button onClick={() => setPage((prev) => prev + 1)} disabled={loading} className=" bg-purple-200 shadow-md py-2 px-4 rounded-lg">
            Next 
          </button>
        </div>
      </div>
    
     <Modal
        person={selectedPerson}
        homeworld={homeworld}
        loading={modalLoading}
        onClose={closeModal}
      />
    

    </div>

    
  );
};

export default Cards;
