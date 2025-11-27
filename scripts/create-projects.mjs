import FormData from "form-data";
import fs from "fs";

const projects = [
  {
    category: "interior",
    title: "Modern Living Room Design",
    files: [
      "attached_assets/stock_images/modern_interior_desi_4803f6dc.jpg",
      "attached_assets/stock_images/modern_interior_desi_d52261df.jpg",
      "attached_assets/stock_images/modern_interior_desi_7ca53a18.jpg",
    ],
    description: "A stunning modern living room design featuring contemporary furnishings, elegant lighting, and sophisticated color schemes. This project showcases our expertise in creating comfortable yet stylish living spaces.",
    location: "Mumbai, India",
    year: "2024",
    featured: true,
  },
  {
    category: "interior",
    title: "Luxury Kitchen Interior",
    files: [
      "attached_assets/stock_images/luxury_kitchen_inter_54af96c3.jpg",
      "attached_assets/stock_images/luxury_kitchen_inter_b52b96dd.jpg",
      "attached_assets/stock_images/luxury_kitchen_inter_7f9d33f3.jpg",
    ],
    description: "An exquisite luxury kitchen design with premium finishes and custom cabinetry. This project demonstrates our attention to detail and commitment to creating functional yet luxurious spaces.",
    location: "Delhi, India",
    year: "2024",
    featured: true,
  },
  {
    category: "construction",
    title: "Modern Steel Frame Building",
    files: [
      "attached_assets/stock_images/modern_building_cons_34b31a63.jpg",
      "attached_assets/stock_images/modern_building_cons_4e6ac54b.jpg",
      "attached_assets/stock_images/modern_building_cons_88831f60.jpg",
    ],
    description: "A cutting-edge commercial construction project featuring modern steel framework. This building represents our capability in handling large-scale infrastructure projects with precision.",
    location: "Bangalore, India",
    year: "2023",
    featured: true,
  },
  {
    category: "construction",
    title: "Residential Complex Construction",
    files: [
      "attached_assets/stock_images/residential_construc_50fd6377.jpg",
      "attached_assets/stock_images/residential_construc_f2383896.jpg",
      "attached_assets/stock_images/residential_construc_eeecf9fb.jpg",
    ],
    description: "A comprehensive residential complex construction project showcasing expertise in multi-unit development with sustainable building practices.",
    location: "Pune, India",
    year: "2023",
    featured: false,
  },
];

async function uploadImage(filePath) {
  const form = new FormData();
  form.append("file", fs.createReadStream(filePath));
  form.append("upload_preset", "avighna_projects");

  const response = await fetch(
    "https://api.cloudinary.com/v1_1/djlqm8zvt/image/upload",
    {
      method: "POST",
      body: form,
    }
  );

  const data = await response.json();
  if (!data.secure_url) throw new Error("Upload failed");
  return data.secure_url;
}

async function createProject(projectData, imageUrls) {
  const response = await fetch("http://localhost:5000/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: projectData.title,
      description: projectData.description,
      category: projectData.category,
      location: projectData.location,
      year: projectData.year,
      images: imageUrls,
      featured: projectData.featured,
    }),
  });

  if (!response.ok) throw new Error(`Create failed: ${response.status}`);
  return await response.json();
}

async function main() {
  console.log("Creating 4 sample projects...\n");

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    console.log(`[${i + 1}/4] ${project.title}`);

    try {
      const imageUrls = [];
      for (const file of project.files) {
        if (fs.existsSync(file)) {
          const url = await uploadImage(file);
          imageUrls.push(url);
          console.log(`  ✓ Uploaded image`);
        }
      }

      if (imageUrls.length > 0) {
        await createProject(project, imageUrls);
        console.log(`  ✓ Project created\n`);
      }
    } catch (err) {
      console.error(`  ✗ Error: ${err.message}\n`);
    }
  }

  console.log("Done!");
}

main();
