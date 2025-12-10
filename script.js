// Task 6: Fetch API to load JSON data
async function loadData() {
  const response = await fetch("travel_recommendation_api.json");
  const data = await response.json();
  console.log("Data loaded successfully:", data);
  return data;
}

// Task 7: Keyword search logic with case-insensitive matching
async function search() {
  const keyword = document.getElementById("searchInput").value.toLowerCase().trim();
  const resultDiv = document.getElementById("results");
  
  if (!keyword) {
    resultDiv.innerHTML = "<p>Please enter a search keyword.</p>";
    return;
  }

  resultDiv.innerHTML = "<p>Loading...</p>";

  const data = await loadData();

  // BEACH Search
  if (keyword.includes("beach")) {
    displayResults(data.beaches, "🏖️ Top Beaches");
    return;
  }

  // TEMPLE Search
  if (keyword.includes("temple")) {
    displayResults(data.temples, "🏛️ Famous Temples");
    return;
  }

  // COUNTRY Search
  const countryFound = data.countries.find(
    (c) => c.name.toLowerCase() === keyword
  );

  if (countryFound) {
    displayResults(countryFound.places, `📍 Places in ${countryFound.name}`);

    // Optional Task 10: Display country date and time
    const options = {
      timeZone: countryFound.timezone,
      hour12: true,
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric'
    };
    const countryTime = new Date().toLocaleTimeString('en-US', options);
    const resultDiv = document.getElementById("results");
    resultDiv.innerHTML += `<p style="text-align: center; font-weight: bold; color: #1a1a1a; margin-top: 20px;">Current time in ${countryFound.name}: ${countryTime}</p>`;
    console.log(`Current time in ${countryFound.name}: ${countryTime}`);
    return;
  }

  // No match found
  resultDiv.innerHTML = "<p>No results found. Try searching for 'beach', 'temple', 'India', or 'Japan'.</p>";
}

// Task 8: Display recommendations with images and descriptions
function displayResults(list, title) {
  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = `<h2>${title}</h2>`;

  if (list.length === 0) {
    resultDiv.innerHTML += "<p>No recommendations available.</p>";
    return;
  }

  list.forEach(place => {
    resultDiv.innerHTML += `
      <div class="card">
        <img src="${place.imageUrl}" alt="${place.name}">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
      </div>
    `;
  });
}

// Task 9: Clear button to reset results
function clearResults() {
  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";
  document.getElementById("searchInput").value = "";
  console.log("Results cleared.");
}
