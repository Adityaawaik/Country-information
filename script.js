const eachCard = document.querySelector(".each-card");

const multipleCards = document.querySelector(".multiple-cards");

const searchCountryName = document.querySelector(".search-country-input");

const filterCountryRegion = document.querySelector(".filter-country-region");

const searchCountryInput = document.querySelector(".search-country-name");

const newCards = async () => {
  const url = "https://restcountries.com/v3.1/independent?status=true";
  const response = await fetch(url);
  const allDataInformation = await response.json();

  const createCard = (eachCountryInformation) => {
    const eachNewCard = eachCard.cloneNode(true);
    eachNewCard.className = "new-cards";

    const eachCardImg = eachNewCard.querySelector(".card-img");
    const eachCardCountryName = eachNewCard.querySelector(".country-name");
    const eachCardCountryRegion = eachNewCard.querySelector(".country-region");
    const eachCountryCapital = eachNewCard.querySelector(".country-capital");
    const eachCountryPopulation = eachNewCard.querySelector(
      ".country-population"
    );

    eachCardImg.src = `${eachCountryInformation.flags.svg}`;
    eachCardCountryName.innerHTML = `${eachCountryInformation.name.common}`;
    eachCardCountryRegion.innerHTML = `Region : ${eachCountryInformation.region}`;
    eachCountryCapital.innerHTML = `Capital : ${eachCountryInformation.capital}`;
    eachCountryPopulation.innerHTML = `Population : ${eachCountryInformation.population.toLocaleString(
      "en-IN"
    )}`;

    return eachNewCard;
  };

  allDataInformation.forEach((country) => {
    multipleCards.append(createCard(country));
  });

  filterCountryRegion.addEventListener("change", (e) => {
    multipleCards.innerHTML = "";
    const selectedRegion = e.target.value;

    allDataInformation
      .filter(
        (country) =>
          country.region === selectedRegion || selectedRegion === "Filter"
      )
      .forEach((country) => {
        multipleCards.append(createCard(country));
      });
  });

  searchCountryName.addEventListener("input", (e) => {
    multipleCards.innerHTML = "";
    const inputSelected = e.target.value.toLowerCase();

    allDataInformation
      .filter(
        (country) =>
          inputSelected === "all" ||
          (country.name.common &&
            country.name.common.toLowerCase().includes(inputSelected))
      )
      .forEach((country) => {
        multipleCards.append(createCard(country));
      });
  });
};

newCards();
