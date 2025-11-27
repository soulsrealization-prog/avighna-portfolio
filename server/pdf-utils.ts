import FormData from "form-data";
import fs from "fs";

export async function extractImagesFromPDF(filePath: string): Promise<string[]> {
  try {
    const form = new FormData();
    form.append("file", fs.createReadStream(filePath));
    form.append("upload_preset", "avighna_projects");
    form.append("resource_type", "auto");

    const uploadResponse = await fetch(
      "https://api.cloudinary.com/v1_1/djlqm8zvt/auto/upload",
      {
        method: "POST",
        body: form as any,
      }
    );

    if (!uploadResponse.ok) {
      throw new Error("Failed to upload PDF to Cloudinary");
    }

    const uploadData = await uploadResponse.json();
    const pdfUrl = uploadData.secure_url;
    const pageCount = uploadData.pages || 1;

    console.log(`PDF uploaded with ${pageCount} pages`);

    // Generate image URLs for each page using Cloudinary transformations
    const imageUrls: string[] = [];
    for (let i = 1; i <= pageCount; i++) {
      const pageImageUrl = `https://res.cloudinary.com/djlqm8zvt/image/fetch/fl_getpage.${i}/f_jpg/q_auto/${encodeURIComponent(pdfUrl)}`;
      imageUrls.push(pageImageUrl);
    }

    return imageUrls;
  } catch (error) {
    console.error("PDF extraction error:", error);
    throw new Error("Failed to extract images from PDF");
  }
}
