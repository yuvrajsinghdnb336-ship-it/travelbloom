// Task 6: Fetch API to call JSON
async function loadData() {
  const response = await fetch("travel_recommendation_api.json");
  const data = await response.json();
  return data;
}

// Task 7: Keyword search logic
async function searchPlace() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "<p>Loading...</p>";

  const data = await loadData();

  // BEACH -----------------------------------------------------------------
  if (keyword.includes("beach")) {
    displayResults(data.beaches, "Top Beaches");
    return;
  }

  // TEMPLE ----------------------------------------------------------------
  if (keyword.includes("temple")) {
    displayResults(data.temples, "Famous Temples");
    return;
  }

  // COUNTRY ---------------------------------------------------------------
  const countryFound = data.countries.find(
    (c) => c.name.toLowerCase() === keyword
  );

  if (countryFound) {
    displayResults(countryFound.places, "Places in " + countryFound.name);

    // Optional Task: Display country time
    const timeZone = countryFound.timezone;
    const time = new Date().toLocaleTimeString("en-US", {
      timeZone,
      hour12: true,
    });

    resultDiv.innerHTML += `<p><strong>Current time in ${countryFound.name}: ${time}</strong></p>`;
    return;
  }

  // No match
  resultDiv.innerHTML = "<p>No results found.</p>";
}

// Task 8: Show recommendations (2 images + description)
function displayResults(list, title) {
  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = `<h2>${title}</h2>`;

  list.forEach(place => {
    resultDiv.innerHTML += `
      <h3>${place.name}</h3>
      <img src="${place.imageUrl}" />
      <p>${place.description}</p>
      <br>
    `;
  });
}

// Task 9: Reset button
function clearResults() {
  document.getElementById("results").innerHTML = "";
  document.getElementById("searchInput").value = "";
}
