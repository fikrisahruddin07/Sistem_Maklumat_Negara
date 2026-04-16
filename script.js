let allCountries = [];

// FETCH API SEKALI SAHAJA
fetch('https://restcountries.com/v3.1/all?fields=name,flags,region,population')
  .then(res => res.json())
  .then(data => {
    allCountries = data;
    displayCountries(data);
  });

// FUNCTION PAPAR NEGARA
function displayCountries(countries) {
  const container = document.getElementById('countryList');

  container.innerHTML = countries.map(country => `
    <div class="card">
      <h3>${country.name.common}</h3>
      <img src="${country.flags.png}" width="80">
      <p>${country.region}</p>
    </div>
  `).join('');
}

// SEARCH FUNCTION
const searchInput = document.getElementById('search');

searchInput.addEventListener('input', function () {
  const keyword = this.value.toLowerCase();

  const filtered = allCountries.filter(country =>
    country.name.common.toLowerCase().includes(keyword)
  );

  displayCountries(filtered);
});