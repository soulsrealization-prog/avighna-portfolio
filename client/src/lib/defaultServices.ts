import livingRoom from "@assets/generated_images/luxury_modern_living_room_interior.png";
import office from "@assets/generated_images/modern_commercial_office_interior.png";

export const defaultServices = {
  interior: {
    icon: "Home",
    title: "Interior Design",
    description: "Transform your living and working spaces with our expert interior design services. We create beautiful, functional environments that reflect your unique style.",
    category: "interior",
    image: livingRoom,
    shortFeatures: ["Space Planning", "Color Consultation", "Material Selection", "Custom Furniture"],
    fullFeatures: [
      "Residential Interior Design",
      "Living Room & Bedroom Design",
      "Kitchen & Bathroom Design",
      "Custom Furniture Design",
      "Color Consultation",
      "Space Planning & Layout",
      "Material & Finish Selection",
      "Lighting Design",
    ],
  },
  construction: {
    icon: "Hammer",
    title: "Construction",
    description: "From new builds to renovations, our construction team delivers quality craftsmanship with attention to detail. We handle projects of all sizes with professionalism.",
    category: "construction",
    image: office,
    shortFeatures: ["Residential & Commercial", "Renovation & Remodeling", "Project Management", "Quality Assurance"],
    fullFeatures: [
      "Commercial Construction",
      "Residential Construction",
      "Renovation & Remodeling",
      "Structural Modifications",
      "Project Management",
      "Turnkey Solutions",
      "Civil Works",
      "Quality Assurance",
    ],
  },
};
