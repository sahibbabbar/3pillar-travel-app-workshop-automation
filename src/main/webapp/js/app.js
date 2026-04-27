// ===================== Dummy Data =====================

const DUMMY_USERS = [
  { id: "user-1", email: "john.doe@example.com", password: "password123", name: "John Doe", avatar: "JD" },
  { id: "user-2", email: "jane.smith@example.com", password: "password123", name: "Jane Smith", avatar: "JS" },
  { id: "user-3", email: "alex.wilson@example.com", password: "password123", name: "Alex Wilson", avatar: "AW" },
  { id: "user-4", email: "demo@travelapp.com", password: "demo", name: "Demo User", avatar: "DU" }
];

const AIRPORTS = [
  { code: "JFK", city: "New York", name: "John F. Kennedy International" },
  { code: "LAX", city: "Los Angeles", name: "Los Angeles International" },
  { code: "ORD", city: "Chicago", name: "O'Hare International" },
  { code: "SFO", city: "San Francisco", name: "San Francisco International" },
  { code: "MIA", city: "Miami", name: "Miami International" },
  { code: "SEA", city: "Seattle", name: "Seattle-Tacoma International" },
  { code: "DFW", city: "Dallas", name: "Dallas/Fort Worth International" },
  { code: "ATL", city: "Atlanta", name: "Hartsfield-Jackson Atlanta International" },
  { code: "DEN", city: "Denver", name: "Denver International" },
  { code: "BOS", city: "Boston", name: "Boston Logan International" },
  { code: "LHR", city: "London", name: "Heathrow Airport" },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle Airport" },
  { code: "NRT", city: "Tokyo", name: "Narita International" },
  { code: "DXB", city: "Dubai", name: "Dubai International" },
  { code: "SIN", city: "Singapore", name: "Changi Airport" }
];

const AIRLINES = [
  { code: "SK", name: "SkyWay Airlines", logo: "sky-logo" },
  { code: "GA", name: "Global Air", logo: "global-logo" },
  { code: "OC", name: "OceanWing", logo: "ocean-logo" },
  { code: "SP", name: "SpeedJet", logo: "speed-logo" },
  { code: "AL", name: "AeroLine", logo: "aero-logo" }
];

// ===================== Utility Functions =====================

function generateFlightNumber(airline) {
  return airline.code + Math.floor(100 + Math.random() * 900);
}

function generatePrice(min, max) {
  return Math.floor(min + Math.random() * (max - min));
}

function addHours(date, hours) {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
}

function formatTime(date) {
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}

function formatDate(date) {
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function formatDuration(hours) {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return h + "h " + m + "m";
}

function generateFlights(from, to, date, passengers) {
  const flights = [];
  const numFlights = 4 + Math.floor(Math.random() * 4);

  for (let i = 0; i < numFlights; i++) {
    const airline = AIRLINES[Math.floor(Math.random() * AIRLINES.length)];
    const departHour = 5 + Math.floor(Math.random() * 16);
    const departMin = Math.floor(Math.random() * 4) * 15;
    const departDate = new Date(date);
    departDate.setHours(departHour, departMin, 0, 0);

    const durationHours = 1.5 + Math.random() * 10;
    const arriveDate = addHours(departDate, durationHours);

    const hasStop = Math.random() > 0.5;
    const stopAirport = hasStop
      ? AIRPORTS.filter(a => a.code !== from && a.code !== to)[Math.floor(Math.random() * (AIRPORTS.length - 2))]
      : null;

    const basePrice = generatePrice(120, 800);
    const flight = {
      id: "flight-" + (i + 1) + "-" + Date.now(),
      flightNumber: generateFlightNumber(airline),
      airline: airline,
      from: AIRPORTS.find(a => a.code === from),
      to: AIRPORTS.find(a => a.code === to),
      departureTime: departDate,
      arrivalTime: arriveDate,
      duration: durationHours,
      stops: hasStop ? 1 : 0,
      stopAirport: stopAirport,
      price: {
        economy: basePrice,
        business: Math.round(basePrice * 2.5),
        first: Math.round(basePrice * 4.2)
      },
      passengers: passengers,
      seatsAvailable: Math.floor(5 + Math.random() * 50),
      aircraft: ["Boeing 737", "Boeing 787", "Airbus A320", "Airbus A380", "Embraer E190"][Math.floor(Math.random() * 5)],
      amenities: {
        wifi: Math.random() > 0.3,
        meals: Math.random() > 0.4,
        entertainment: Math.random() > 0.3,
        power: Math.random() > 0.2,
        legroom: ["Standard", "Extra", "Premium"][Math.floor(Math.random() * 3)]
      }
    };
    flights.push(flight);
  }

  flights.sort((a, b) => a.departureTime - b.departureTime);
  return flights;
}

// ===================== State Management =====================

const AppState = {
  currentUser: JSON.parse(sessionStorage.getItem("travelapp_user") || "null"),
  searchResults: JSON.parse(sessionStorage.getItem("travelapp_flights") || "null"),
  returnResults: JSON.parse(sessionStorage.getItem("travelapp_return_flights") || "null"),
  selectedFlight: JSON.parse(sessionStorage.getItem("travelapp_selected") || "null"),
  selectedReturn: JSON.parse(sessionStorage.getItem("travelapp_selected_return") || "null"),
  searchParams: JSON.parse(sessionStorage.getItem("travelapp_search") || "null"),

  setUser(user) {
    this.currentUser = user;
    sessionStorage.setItem("travelapp_user", JSON.stringify(user));
  },

  clearUser() {
    this.currentUser = null;
    sessionStorage.removeItem("travelapp_user");
  },

  setFlights(flights) {
    this.searchResults = flights;
    sessionStorage.setItem("travelapp_flights", JSON.stringify(flights));
  },

  setReturnFlights(flights) {
    this.returnResults = flights;
    if (flights) {
      sessionStorage.setItem("travelapp_return_flights", JSON.stringify(flights));
    } else {
      sessionStorage.removeItem("travelapp_return_flights");
    }
  },

  setSelected(flight) {
    this.selectedFlight = flight;
    if (flight) {
      sessionStorage.setItem("travelapp_selected", JSON.stringify(flight));
    } else {
      sessionStorage.removeItem("travelapp_selected");
    }
  },

  setSelectedReturn(flight) {
    this.selectedReturn = flight;
    if (flight) {
      sessionStorage.setItem("travelapp_selected_return", JSON.stringify(flight));
    } else {
      sessionStorage.removeItem("travelapp_selected_return");
    }
  },

  setSearchParams(params) {
    this.searchParams = params;
    sessionStorage.setItem("travelapp_search", JSON.stringify(params));
  }
};

// ===================== Router =====================

function navigate(page) {
  window.location.href = page;
}

// ===================== Auth Functions =====================

function handleSignIn(event) {
  event.preventDefault();

  const email = document.getElementById("signin-email").value.trim();
  const password = document.getElementById("signin-password").value;
  const errorDiv = document.getElementById("signin-error");

  errorDiv.classList.add("d-none");

  const user = DUMMY_USERS.find(u => u.email === email && u.password === password);

  if (user) {
    AppState.setUser({ id: user.id, email: user.email, name: user.name, avatar: user.avatar });
    navigate("booking.html");
  } else {
    errorDiv.textContent = "Invalid email or password. Please try again.";
    errorDiv.classList.remove("d-none");
  }
}

function handleSignOut() {
  AppState.clearUser();
  navigate("index.html");
}

function requireAuth() {
  if (!AppState.currentUser) {
    navigate("index.html");
    return false;
  }
  return true;
}

function updateNavUser() {
  const userNav = document.getElementById("nav-user-name");
  const userAvatar = document.getElementById("nav-user-avatar");
  if (userNav && AppState.currentUser) {
    userNav.textContent = AppState.currentUser.name;
  }
  if (userAvatar && AppState.currentUser) {
    userAvatar.textContent = AppState.currentUser.avatar;
  }
}

// ===================== Booking Functions =====================

function populateAirports() {
  const fromSelect = document.getElementById("booking-from");
  const toSelect = document.getElementById("booking-to");

  if (!fromSelect || !toSelect) return;

  AIRPORTS.forEach(airport => {
    const optionFrom = document.createElement("option");
    optionFrom.value = airport.code;
    optionFrom.textContent = airport.city + " (" + airport.code + ")";
    fromSelect.appendChild(optionFrom);

    const optionTo = document.createElement("option");
    optionTo.value = airport.code;
    optionTo.textContent = airport.city + " (" + airport.code + ")";
    toSelect.appendChild(optionTo);
  });
}

function handleTripTypeChange() {
  const tripType = document.querySelector('input[name="tripType"]:checked').value;
  const returnCol = document.getElementById("return-date-col");
  const returnInput = document.getElementById("booking-return-date");
  if (tripType === "roundtrip") {
    returnCol.classList.remove("d-none");
    returnCol.style.display = "";
    returnCol.hidden = false;
    returnInput.disabled = false;
    returnInput.required = true;
    const dep = document.getElementById("booking-date").value;
    if (dep) {
      returnInput.setAttribute("min", dep);
      if (returnInput.value && returnInput.value < dep) returnInput.value = dep;
    }
  } else {
    returnCol.classList.add("d-none");
    returnCol.style.display = "none";
    returnCol.hidden = true;
    returnInput.required = false;
    returnInput.value = "";
    returnInput.disabled = true;
  }
}

function handleSearch(event) {
  event.preventDefault();

  const from = document.getElementById("booking-from").value;
  const to = document.getElementById("booking-to").value;
  const date = document.getElementById("booking-date").value;
  const returnDate = document.getElementById("booking-return-date").value;
  const passengers = parseInt(document.getElementById("booking-passengers").value, 10);
  const tripType = document.querySelector('input[name="tripType"]:checked').value;
  const errorDiv = document.getElementById("booking-error");

  errorDiv.classList.add("d-none");

  if (from === to) {
    errorDiv.textContent = "Departure and arrival airports must be different.";
    errorDiv.classList.remove("d-none");
    return;
  }

  if (tripType === "roundtrip") {
    if (!returnDate) {
      errorDiv.textContent = "Please select a return date.";
      errorDiv.classList.remove("d-none");
      return;
    }
    if (new Date(returnDate) < new Date(date)) {
      errorDiv.textContent = "Return date must be on or after the departure date.";
      errorDiv.classList.remove("d-none");
      return;
    }
  }

  const searchParams = {
    from,
    to,
    date,
    returnDate: tripType === "roundtrip" ? returnDate : null,
    passengers,
    tripType
  };
  AppState.setSearchParams(searchParams);

  const flights = generateFlights(from, to, date, passengers);
  AppState.setFlights(flights);

  let returnFlights = null;
  if (tripType === "roundtrip") {
    returnFlights = generateFlights(to, from, returnDate, passengers);
  }
  AppState.setReturnFlights(returnFlights);

  AppState.setSelected(null);
  AppState.setSelectedReturn(null);

  renderFlightResults(flights, returnFlights, searchParams);
}

function renderFlightResults(flights, returnFlights, searchParams) {
  const resultsSection = document.getElementById("search-results");
  const resultsCount = document.getElementById("results-count");
  const resultsBody = document.getElementById("results-body");

  resultsSection.classList.remove("d-none");

  const totalCount = flights.length + (returnFlights ? returnFlights.length : 0);
  resultsCount.textContent = totalCount + " flights found";

  const fromAirport = AIRPORTS.find(a => a.code === searchParams.from);
  const toAirport = AIRPORTS.find(a => a.code === searchParams.to);
  const dateLabel = new Date(searchParams.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  if (searchParams.tripType === "roundtrip" && searchParams.returnDate) {
    const returnLabel = new Date(searchParams.returnDate).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    document.getElementById("results-route").textContent =
      fromAirport.city + " ⇄ " + toAirport.city;
    document.getElementById("results-date").textContent = dateLabel + " — " + returnLabel;
  } else {
    document.getElementById("results-route").textContent =
      fromAirport.city + " → " + toAirport.city;
    document.getElementById("results-date").textContent = dateLabel;
  }

  resultsBody.innerHTML = "";

  // Outbound section
  const outboundHeader = document.createElement("div");
  outboundHeader.className = "mt-3 mb-2";
  outboundHeader.innerHTML =
    '<h5 class="fw-bold mb-1"><i class="bi bi-airplane me-2"></i>Outbound: ' +
      fromAirport.city + ' → ' + toAirport.city +
    '</h5>' +
    '<small class="text-muted">' + dateLabel + '</small>';
  resultsBody.appendChild(outboundHeader);

  const outboundBody = document.createElement("div");
  outboundBody.id = "results-outbound-body";
  resultsBody.appendChild(outboundBody);
  flights.forEach(function(flight, index) {
    outboundBody.appendChild(createFlightCard(flight, index, "outbound"));
  });

  // Return section
  if (returnFlights) {
    const returnHeader = document.createElement("div");
    returnHeader.className = "mt-4 mb-2";
    returnHeader.innerHTML =
      '<h5 class="fw-bold mb-1"><i class="bi bi-airplane-fill me-2"></i>Return: ' +
        toAirport.city + ' → ' + fromAirport.city +
      '</h5>' +
      '<small class="text-muted">' + new Date(searchParams.returnDate).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + '</small>';
    resultsBody.appendChild(returnHeader);

    const returnBody = document.createElement("div");
    returnBody.id = "results-return-body";
    resultsBody.appendChild(returnBody);
    returnFlights.forEach(function(flight, index) {
      returnBody.appendChild(createFlightCard(flight, index, "return"));
    });

    // Continue to Booking button
    const continueWrap = document.createElement("div");
    continueWrap.className = "text-end mt-4";
    continueWrap.innerHTML =
      '<div class="alert alert-info d-none" id="continue-hint" role="alert"></div>' +
      '<button class="btn btn-primary btn-lg" id="continue-booking-btn" onclick="goToDetails()" disabled>' +
        '<i class="bi bi-arrow-right-circle me-2"></i>Continue to Booking' +
      '</button>';
    resultsBody.appendChild(continueWrap);
  }

  updateSelectionUI();
  resultsSection.scrollIntoView({ behavior: "smooth" });
}

function createFlightCard(flight, index, direction) {
  const dep = new Date(flight.departureTime);
  const arr = new Date(flight.arrivalTime);

  const card = document.createElement("div");
  card.className = "card flight-card mb-3";
  card.id = "flight-card-" + direction + "-" + index;
  card.setAttribute("data-flight-id", flight.id);
  card.setAttribute("data-direction", direction);

  card.innerHTML =
    '<div class="card-body">' +
      '<div class="row align-items-center">' +
        '<div class="col-md-2 text-center">' +
          '<div class="airline-badge" id="airline-badge-' + direction + '-' + index + '">' +
            '<i class="bi bi-airplane"></i>' +
          '</div>' +
          '<p class="airline-name mb-0" id="airline-name-' + direction + '-' + index + '">' + flight.airline.name + '</p>' +
          '<small class="text-muted" id="flight-number-' + direction + '-' + index + '">' + flight.flightNumber + '</small>' +
        '</div>' +
        '<div class="col-md-6">' +
          '<div class="d-flex justify-content-between align-items-center">' +
            '<div class="text-center">' +
              '<h4 class="mb-0 fw-bold" id="departure-time-' + direction + '-' + index + '">' + formatTime(dep) + '</h4>' +
              '<small class="text-muted" id="departure-code-' + direction + '-' + index + '">' + flight.from.code + '</small>' +
            '</div>' +
            '<div class="flight-path text-center flex-grow-1 mx-3">' +
              '<small class="text-muted d-block" id="flight-duration-' + direction + '-' + index + '">' + formatDuration(flight.duration) + '</small>' +
              '<div class="flight-line"></div>' +
              '<small class="' + (flight.stops === 0 ? "text-success" : "text-warning") + '" id="flight-stops-' + direction + '-' + index + '">' +
                (flight.stops === 0 ? "Non-stop" : "1 stop" + (flight.stopAirport ? " (" + flight.stopAirport.code + ")" : "")) +
              '</small>' +
            '</div>' +
            '<div class="text-center">' +
              '<h4 class="mb-0 fw-bold" id="arrival-time-' + direction + '-' + index + '">' + formatTime(arr) + '</h4>' +
              '<small class="text-muted" id="arrival-code-' + direction + '-' + index + '">' + flight.to.code + '</small>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="col-md-2 text-center">' +
          '<div class="amenities-icons">' +
            (flight.amenities.wifi ? '<i class="bi bi-wifi me-1" title="WiFi"></i>' : "") +
            (flight.amenities.meals ? '<i class="bi bi-cup-hot me-1" title="Meals"></i>' : "") +
            (flight.amenities.entertainment ? '<i class="bi bi-display me-1" title="Entertainment"></i>' : "") +
            (flight.amenities.power ? '<i class="bi bi-plug me-1" title="Power Outlet"></i>' : "") +
          '</div>' +
          '<small class="text-muted">' + flight.seatsAvailable + ' seats left</small>' +
        '</div>' +
        '<div class="col-md-2 text-end">' +
          '<h3 class="price-tag mb-1" id="flight-price-' + direction + '-' + index + '">$' + flight.price.economy + '</h3>' +
          '<small class="text-muted">per person</small><br>' +
          '<button class="btn btn-primary btn-select-flight mt-2" id="select-flight-btn-' + direction + '-' + index + '" onclick="selectFlight(\'' + direction + '\', ' + index + ')">' +
            'Select' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</div>';

  return card;
}

function selectFlight(direction, index) {
  if (typeof direction === "number") {
    // Backward-compat: single arg means outbound
    index = direction;
    direction = "outbound";
  }

  const params = AppState.searchParams;
  const isRoundTrip = params && params.tripType === "roundtrip";

  if (direction === "outbound") {
    const flights = AppState.searchResults;
    if (!flights || !flights[index]) return;
    AppState.setSelected(flights[index]);
  } else {
    const flights = AppState.returnResults;
    if (!flights || !flights[index]) return;
    AppState.setSelectedReturn(flights[index]);
  }

  if (!isRoundTrip) {
    navigate("details.html");
    return;
  }

  updateSelectionUI();
}

function updateSelectionUI() {
  const params = AppState.searchParams;
  const isRoundTrip = params && params.tripType === "roundtrip";

  const outbound = AppState.searchResults || [];
  outbound.forEach(function(f, i) {
    const card = document.getElementById("flight-card-outbound-" + i);
    const btn = document.getElementById("select-flight-btn-outbound-" + i);
    if (!card || !btn) return;
    const isSelected = AppState.selectedFlight && AppState.selectedFlight.id === f.id;
    card.classList.toggle("border-primary", isSelected);
    card.classList.toggle("border-2", isSelected);
    btn.textContent = isSelected ? "Selected" : "Select";
    btn.classList.toggle("btn-success", isSelected);
    btn.classList.toggle("btn-primary", !isSelected);
  });

  if (isRoundTrip) {
    const ret = AppState.returnResults || [];
    ret.forEach(function(f, i) {
      const card = document.getElementById("flight-card-return-" + i);
      const btn = document.getElementById("select-flight-btn-return-" + i);
      if (!card || !btn) return;
      const isSelected = AppState.selectedReturn && AppState.selectedReturn.id === f.id;
      card.classList.toggle("border-primary", isSelected);
      card.classList.toggle("border-2", isSelected);
      btn.textContent = isSelected ? "Selected" : "Select";
      btn.classList.toggle("btn-success", isSelected);
      btn.classList.toggle("btn-primary", !isSelected);
    });

    const continueBtn = document.getElementById("continue-booking-btn");
    const hint = document.getElementById("continue-hint");
    if (continueBtn) {
      const ready = AppState.selectedFlight && AppState.selectedReturn;
      continueBtn.disabled = !ready;
      if (hint) {
        if (ready) {
          hint.classList.add("d-none");
        } else {
          hint.classList.remove("d-none");
          if (!AppState.selectedFlight && !AppState.selectedReturn) {
            hint.textContent = "Select an outbound and a return flight to continue.";
          } else if (!AppState.selectedFlight) {
            hint.textContent = "Select an outbound flight to continue.";
          } else {
            hint.textContent = "Select a return flight to continue.";
          }
        }
      }
    }
  }
}

function goToDetails() {
  if (!AppState.selectedFlight) return;
  if (AppState.searchParams && AppState.searchParams.tripType === "roundtrip" && !AppState.selectedReturn) return;
  navigate("details.html");
}

// ===================== Flight Details Functions =====================

function renderFlightDetails() {
  const flight = AppState.selectedFlight;
  const params = AppState.searchParams;

  if (!flight || !params) {
    navigate("booking.html");
    return;
  }

  const dep = new Date(flight.departureTime);
  const arr = new Date(flight.arrivalTime);

  document.getElementById("detail-airline-name").textContent = flight.airline.name;
  document.getElementById("detail-flight-number").textContent = flight.flightNumber;
  document.getElementById("detail-aircraft").textContent = flight.aircraft;

  document.getElementById("detail-dep-time").textContent = formatTime(dep);
  document.getElementById("detail-dep-date").textContent = formatDate(dep);
  document.getElementById("detail-dep-airport").textContent = flight.from.name;
  document.getElementById("detail-dep-code").textContent = flight.from.code;

  document.getElementById("detail-arr-time").textContent = formatTime(arr);
  document.getElementById("detail-arr-date").textContent = formatDate(arr);
  document.getElementById("detail-arr-airport").textContent = flight.to.name;
  document.getElementById("detail-arr-code").textContent = flight.to.code;

  document.getElementById("detail-duration").textContent = formatDuration(flight.duration);
  document.getElementById("detail-stops").textContent = flight.stops === 0 ? "Non-stop" : "1 Stop (" + flight.stopAirport.code + ")";
  document.getElementById("detail-stops").className = flight.stops === 0 ? "badge bg-success" : "badge bg-warning text-dark";

  document.getElementById("detail-wifi").innerHTML = flight.amenities.wifi
    ? '<i class="bi bi-check-circle-fill text-success"></i> Available'
    : '<i class="bi bi-x-circle-fill text-danger"></i> Not available';
  document.getElementById("detail-meals").innerHTML = flight.amenities.meals
    ? '<i class="bi bi-check-circle-fill text-success"></i> Included'
    : '<i class="bi bi-x-circle-fill text-danger"></i> Not included';
  document.getElementById("detail-entertainment").innerHTML = flight.amenities.entertainment
    ? '<i class="bi bi-check-circle-fill text-success"></i> Available'
    : '<i class="bi bi-x-circle-fill text-danger"></i> Not available';
  document.getElementById("detail-power").innerHTML = flight.amenities.power
    ? '<i class="bi bi-check-circle-fill text-success"></i> Available'
    : '<i class="bi bi-x-circle-fill text-danger"></i> Not available';
  document.getElementById("detail-legroom").textContent = flight.amenities.legroom;

  document.getElementById("price-economy").textContent = "$" + flight.price.economy;
  document.getElementById("price-business").textContent = "$" + flight.price.business;
  document.getElementById("price-first").textContent = "$" + flight.price.first;

  document.getElementById("detail-passengers").textContent = params.passengers;

  renderReturnFlightCard();

  updatePriceSummary("economy");

  renderPassengerForms(params.passengers);
}

function renderReturnFlightCard() {
  const card = document.getElementById("return-flight-info-card");
  const summaryRow = document.getElementById("summary-return-row");
  const ret = AppState.selectedReturn;
  if (!card) return;

  if (!ret) {
    card.classList.add("d-none");
    if (summaryRow) summaryRow.classList.add("d-none");
    return;
  }

  card.classList.remove("d-none");
  if (summaryRow) summaryRow.classList.remove("d-none");

  const dep = new Date(ret.departureTime);
  const arr = new Date(ret.arrivalTime);

  document.getElementById("return-airline-name").textContent = ret.airline.name;
  document.getElementById("return-flight-number").textContent = ret.flightNumber;
  document.getElementById("return-aircraft").textContent = ret.aircraft;

  document.getElementById("return-dep-time").textContent = formatTime(dep);
  document.getElementById("return-dep-date").textContent = formatDate(dep);
  document.getElementById("return-dep-airport").textContent = ret.from.name;
  document.getElementById("return-dep-code").textContent = ret.from.code;

  document.getElementById("return-arr-time").textContent = formatTime(arr);
  document.getElementById("return-arr-date").textContent = formatDate(arr);
  document.getElementById("return-arr-airport").textContent = ret.to.name;
  document.getElementById("return-arr-code").textContent = ret.to.code;

  document.getElementById("return-duration").textContent = formatDuration(ret.duration);
  const stopsEl = document.getElementById("return-stops");
  stopsEl.textContent = ret.stops === 0 ? "Non-stop" : "1 Stop (" + ret.stopAirport.code + ")";
  stopsEl.className = ret.stops === 0 ? "badge bg-success" : "badge bg-warning text-dark";
}

function renderPassengerForms(count) {
  const container = document.getElementById("passenger-forms-container");
  if (!container) return;
  container.innerHTML = "";

  for (let i = 0; i < count; i++) {
    const section = document.createElement("div");
    section.className = "passenger-section" + (i > 0 ? " mt-4 pt-4 border-top" : "");
    section.id = "passenger-section-" + i;
    section.innerHTML =
      '<h6 class="mb-3 text-primary fw-semibold">' +
        '<i class="bi bi-person-fill me-1"></i>Passenger ' + (i + 1) +
        (i === 0 ? ' <span class="badge bg-secondary ms-1">Primary</span>' : '') +
      '</h6>' +
      '<div class="row g-3">' +
        '<div class="col-md-6">' +
          '<label for="detail-passenger-name-' + i + '" class="form-label">Full Name</label>' +
          '<input type="text" class="form-control passenger-name" id="detail-passenger-name-' + i + '" name="passengerName_' + i + '" required>' +
        '</div>' +
        '<div class="col-md-6">' +
          '<label for="detail-passenger-email-' + i + '" class="form-label">Email</label>' +
          '<input type="email" class="form-control passenger-email" id="detail-passenger-email-' + i + '" name="passengerEmail_' + i + '" required>' +
        '</div>' +
        '<div class="col-md-6">' +
          '<label for="detail-passenger-phone-' + i + '" class="form-label">Phone Number</label>' +
          '<input type="tel" class="form-control passenger-phone" id="detail-passenger-phone-' + i + '" name="passengerPhone_' + i + '" placeholder="+1 (555) 000-0000" required>' +
        '</div>' +
        '<div class="col-md-6">' +
          '<label for="detail-passenger-dob-' + i + '" class="form-label">Date of Birth</label>' +
          '<input type="date" class="form-control" id="detail-passenger-dob-' + i + '" name="passengerDob_' + i + '">' +
        '</div>' +
        '<div class="col-md-6">' +
          '<label for="detail-passenger-passport-' + i + '" class="form-label">Passport Number</label>' +
          '<input type="text" class="form-control" id="detail-passenger-passport-' + i + '" name="passportNumber_' + i + '" placeholder="Optional">' +
        '</div>' +
        '<div class="col-md-6">' +
          '<label for="detail-seat-preference-' + i + '" class="form-label">Seat Preference</label>' +
          '<select class="form-select" id="detail-seat-preference-' + i + '" name="seatPreference_' + i + '">' +
            '<option value="no-preference">No Preference</option>' +
            '<option value="window">Window</option>' +
            '<option value="aisle">Aisle</option>' +
            '<option value="middle">Middle</option>' +
          '</select>' +
        '</div>' +
      '</div>';
    container.appendChild(section);
  }

  if (AppState.currentUser) {
    const firstName = document.getElementById("detail-passenger-name-0");
    const firstEmail = document.getElementById("detail-passenger-email-0");
    if (firstName) firstName.value = AppState.currentUser.name;
    if (firstEmail) firstEmail.value = AppState.currentUser.email;
  }
}

function updatePriceSummary(cabinClass) {
  const flight = AppState.selectedFlight;
  const ret = AppState.selectedReturn;
  const params = AppState.searchParams;
  const outboundPrice = flight.price[cabinClass];
  const returnPrice = ret ? ret.price[cabinClass] : 0;
  const perPassenger = outboundPrice + returnPrice;
  const total = perPassenger * params.passengers;
  const taxes = Math.round(total * 0.12);
  const grandTotal = total + taxes;

  document.getElementById("summary-class").textContent =
    cabinClass.charAt(0).toUpperCase() + cabinClass.slice(1);
  document.getElementById("summary-base-price").textContent = "$" + outboundPrice;
  const returnPriceEl = document.getElementById("summary-return-price");
  if (returnPriceEl) returnPriceEl.textContent = "$" + returnPrice;
  document.getElementById("detail-passengers").textContent = params.passengers;
  document.getElementById("summary-subtotal").textContent = "$" + total;
  document.getElementById("summary-taxes").textContent = "$" + taxes;
  document.getElementById("summary-total").textContent = "$" + grandTotal;
}

function handleClassSelect(cabinClass) {
  document.querySelectorAll(".class-option").forEach(function(el) {
    el.classList.remove("active");
  });
  document.getElementById("class-" + cabinClass).classList.add("active");
  updatePriceSummary(cabinClass);
}

function handleBooking(event) {
  event.preventDefault();

  const errorDiv = document.getElementById("booking-detail-error");
  const count = AppState.searchParams.passengers;
  const passengerNames = [];

  for (let i = 0; i < count; i++) {
    const name = document.getElementById("detail-passenger-name-" + i).value.trim();
    const email = document.getElementById("detail-passenger-email-" + i).value.trim();
    const phone = document.getElementById("detail-passenger-phone-" + i).value.trim();

    if (!name || !email || !phone) {
      errorDiv.classList.remove("d-none");
      errorDiv.textContent = "Please fill in all required details for Passenger " + (i + 1) + ".";
      return;
    }
    passengerNames.push(name);
  }

  errorDiv.classList.add("d-none");

  const modal = new bootstrap.Modal(document.getElementById("booking-confirmation-modal"));
  const ret = AppState.selectedReturn;
  document.getElementById("confirm-flight").textContent =
    ret ? AppState.selectedFlight.flightNumber + " / " + ret.flightNumber : AppState.selectedFlight.flightNumber;
  document.getElementById("confirm-route").textContent =
    ret
      ? AppState.selectedFlight.from.city + " ⇄ " + AppState.selectedFlight.to.city
      : AppState.selectedFlight.from.city + " → " + AppState.selectedFlight.to.city;
  document.getElementById("confirm-total").textContent = document.getElementById("summary-total").textContent;
  document.getElementById("confirm-passenger").textContent =
    passengerNames.length > 1 ? passengerNames[0] + " +" + (passengerNames.length - 1) + " more" : passengerNames[0];
  modal.show();
}

function handleSortChange() {
  const sortBy = document.getElementById("sort-flights").value;
  const sorter = function(list) {
    const flights = list.slice();
    switch (sortBy) {
      case "price-low":
        flights.sort((a, b) => a.price.economy - b.price.economy);
        break;
      case "price-high":
        flights.sort((a, b) => b.price.economy - a.price.economy);
        break;
      case "duration":
        flights.sort((a, b) => a.duration - b.duration);
        break;
      case "departure":
        flights.sort((a, b) => new Date(a.departureTime) - new Date(b.departureTime));
        break;
      case "arrival":
        flights.sort((a, b) => new Date(a.arrivalTime) - new Date(b.arrivalTime));
        break;
    }
    return flights;
  };

  const outbound = sorter(AppState.searchResults || []);
  const ret = AppState.returnResults ? sorter(AppState.returnResults) : null;
  AppState.setFlights(outbound);
  if (ret) AppState.setReturnFlights(ret);

  renderFlightResults(outbound, ret, AppState.searchParams);
}
