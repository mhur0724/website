import Work1 from "../../assets/work-1.svg";
import Work2 from "../../assets/work-2.svg";
import Work3 from "../../assets/work-3.svg";

const ProjectsData = [
  {
    id: 0,
    image: Work1,
    title: "Basketball Roster App",
    link: "https://basketballroster.vercel.app/",
    github: "https://github.com/mhur0724/basketball-api",
    description : "A full-stack web application to create, update, and manage basketball players. Built a RESTful API using Node.js, Express, and PostgreSQL, following clean routing principles. Designed a responsive frontend in React and deployed it on Vercel. Backend is hosted on Railway with seamless API integration. Demonstrates CRUD functionality, client-server interaction, and end-to-end deployment.",
    stack : ["React", "Node.js", "Express", "PostgreSQL"]

  },
  {
    id: 1,
    image: Work2,
    title: "Couleurs eCommerce Site",
    link: "https://mhur0724.github.io/ecommerce/",
    github: "https://github.com/mhur0724/ecommerce",
    description : "A front-end eCommerce prototype built with React to showcase product listings and shopping cart functionality. Implemented reusable components for product grids, navigation, and checkout flow. Focused on responsive UI design and smooth client-side interactivity to simulate a real-world online store experience. Demonstrates component-driven development, state management, and modular design principles.",
    stack : ["React", "JavaScript", "CSS"]
  },
  {
    id: 2,
    image: Work3,
    title: "Natural Event Tracker",
    link: "https://natural-event-tracker.vercel.app/",
    github: "https://github.com/mhur0724/couleurs-react",
    description : "An interactive web app that visualizes real-time natural events such as wildfires, earthquakes, and volcanoes on a world map. Integrated the NASA EONET API with Google Maps API to fetch and display event data dynamically. Designed an intuitive interface that allows users to filter events by category and explore geographic impacts. Highlights API integration, geospatial data visualization, and asynchronous data handling in React.",
    stack : ["React", "Google Maps API", "NASA EONET API"]
  },
];

export default ProjectsData;
