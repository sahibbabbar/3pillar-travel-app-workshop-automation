# 3Pillar Travel App Workshop

A simple flight booking demo web application built for a workshop on automation testing. The frontend is a static site (HTML/CSS/JS with Bootstrap 5) served by a tiny embedded Java HTTP server.

## Tech Stack

- **Backend**: Java 21 (JDK built-in `com.sun.net.httpserver.HttpServer`)
- **Build**: Maven
- **Frontend**: HTML5, CSS3, vanilla JavaScript, Bootstrap 5.3, Bootstrap Icons
- **Data**: In-memory dummy data (users, airports, airlines); flights generated on the fly

## Project Structure

```
.
├── pom.xml
└── src/main/
    ├── java/org/example/Main.java     # Static file HTTP server (port 8080)
    └── webapp/
        ├── index.html                  # Sign-in page
        ├── booking.html                # Flight search & results
        ├── details.html                # Flight details & passenger info
        ├── css/style.css
        └── js/app.js                   # All client-side logic
```

## Features

- Sign in with demo accounts
- Search one-way or round-trip flights between 15 airports
- View randomly generated flight results with sorting
- Select outbound and (optionally) return flights
- Enter passenger details and complete a mock booking

## Demo Accounts

| Email | Password |
|---|---|
| `demo@travelapp.com` | `demo` |
| `john.doe@example.com` | `password123` |
| `jane.smith@example.com` | `password123` |
| `alex.wilson@example.com` | `password123` |

## Getting Started

### Prerequisites

- JDK 21+
- Maven 3.6+

### Run

```bash
mvn compile exec:java -Dexec.mainClass=org.example.Main
```

Or compile and run directly:

```bash
mvn compile
java -cp target/classes org.example.Main
```

The app starts at: **http://localhost:8080/**

The server resolves `src/main/webapp` from the working directory (or its parent), so run from the project root.

## Notes

- All data is dummy/in-memory — no database, no real backend APIs.
- Flight results are randomized on each search.
- Intended as a target application for UI test automation exercises.