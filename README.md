# TravelBloom - Travel Recommendation Web Application

A modern, interactive web application that helps users discover the best travel destinations based on their interests. Search for beaches, temples, or explore countries with real-time timezone information.

## Features

✨ **Smart Search**
- Case-insensitive keyword search for beaches, temples, and countries
- Real-time recommendations with images and descriptions
- Support for multiple search variations

🌍 **Destination Recommendations**
- **Beaches**: Discover beautiful coastal destinations
- **Temples**: Explore cultural and spiritual sites
- **Countries**: Get detailed information about countries with local time

🕐 **Real-Time Timezone**
- Display current time in recommended country's timezone
- Use JavaScript `toLocaleTimeString()` method for accurate timezone conversion

📱 **Responsive Design**
- Mobile-friendly interface
- Works seamlessly on desktop, tablet, and mobile devices
- Beautiful gradient styling and animations

🎨 **User Experience**
- Intuitive navigation bar with logo
- Smooth hover effects and transitions
- Professional card-based layout for recommendations
- Social media links on homepage

## Pages

### Home Page (`index.html`)
- Hero section with background image
- Navigation bar with search functionality
- Search bar, Search button, and Reset button
- Social media links
- Search results section

### About Us (`about.html`)
- Company information and mission
- Team member profiles with roles
- Feature highlights
- Navigation without search bar

### Contact Us (`contact.html`)
- Contact form with validation
- Name, email, and message fields
- Submit button with confirmation
- Additional contact information
- Navigation without search bar

## Project Structure

```
travelio/
├── index.html                          # Home page
├── about.html                          # About us page
├── contact.html                        # Contact page
├── script.js                           # Main JavaScript file
├── style.css                           # Stylesheet
├── travel_recommendation_api.json      # Data file with travel recommendations
├── images/                             # Image assets directory
│   ├── beach1.jpg
│   ├── beach2.jpg
│   ├── temple1.jpg
│   ├── temple2.jpg
│   ├── india1.jpg
│   ├── japan1.jpg
│   └── [other travel images]
├── README.md                           # This file
└── .gitignore                          # Git ignore file
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/travelbloom.git
   cd travelbloom
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - No server or dependencies required

## How to Use

1. **Search for Destinations**
   - Enter keywords: "beach", "temple", "India", or "Japan"
   - Click the "Search" button to view recommendations

2. **View Results**
   - See destination images, names, and descriptions
   - For countries, view the current local time

3. **Reset Search**
   - Click the "Reset" button to clear all results and search field

4. **Explore Pages**
   - Navigate to "About Us" to learn about the team
   - Use "Contact Us" to send us a message

## API Data

The application uses `travel_recommendation_api.json` containing:

### Beaches
- White Sand Beach
- Golden Coast Beach

### Temples
- Ancient Heritage Temple
- Golden Shrine Temple

### Countries
- **India** (Timezone: Asia/Kolkata)
  - Taj Mahal
  - Kerala Backwaters
- **Japan** (Timezone: Asia/Tokyo)
  - Mount Fuji
  - Kyoto Temples

## JavaScript Functions

### Core Functions

- **`loadData()`** - Fetches data from JSON file using Fetch API
- **`search()`** - Executes search with case-insensitive keyword matching
- **`displayResults(list, title)`** - Renders search results as cards
- **`clearResults()`** - Clears all results and resets the search input

### Optional Feature: Timezone Display

```javascript
const options = {
  timeZone: 'Asia/Kolkata',
  hour12: true,
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric'
};
const countryTime = new Date().toLocaleTimeString('en-US', options);
console.log("Current time in India:", countryTime);
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Advanced styling with gradients, flexbox, and animations
- **JavaScript (ES6+)** - Async/await, Fetch API, DOM manipulation
- **JSON** - Data storage and retrieval

## Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Styling Highlights

- **Color Scheme**: Orange (#ff9500) and Dark (#1a1a1a)
- **Responsive Grid**: Mobile-first design approach
- **Animations**: Smooth transitions and hover effects
- **Shadows & Depth**: Professional card shadows and elevation

## Future Enhancements

- [ ] Add more destination categories
- [ ] Implement user ratings and reviews
- [ ] Add booking functionality
- [ ] Create backend API
- [ ] Add authentication system
- [ ] Implement dark mode
- [ ] Add multi-language support

## License

This project is open source and available under the MIT License.

## Author

**Travel Recommendation Team**
- Frontend: Yuvraj Singh
- Backend: Ananya Sharma
- Design: Rohan Verma

## Contact & Support

For questions, feedback, or issues:
- Email: info@travelbloom.com
- Phone: +1 (555) 123-4567
- Address: 123 Travel Street, Adventure City, AC 12345

---

**Happy Travels! 🌍✈️🏖️**
