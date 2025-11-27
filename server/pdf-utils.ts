import FormData from "form-data";
import fs from "fs";

export async function extractImagesFromPDF(filePath: string): Promise<string[]> {
  try {
    const form = new FormData();
    form.append("file", fs.createReadStream(filePath));
    form.append("upload_preset", "avighna_projects");

    console.log("Uploading PDF to Cloudinary...");

    // Use the correct unsigned upload endpoint for this cloud
    const uploadResponse = await fetch(
      "https://api.cloudinary.com/v1_1/djlqm8zvt/image/upload",
      {
        method: "POST",
        body: form as any,
      }
    );

    console.log("Cloudinary response status:", uploadResponse.status);

    if (!uploadResponse.ok) {
      const errorData = await uploadResponse.text();
      console.error("Cloudinary error:", errorData);
      throw new Error(`Cloudinary upload failed with status ${uploadResponse.status}`);
    }

    const uploadData = await uploadResponse.json();
    console.log("Cloudinary upload successful - got URL");

    if (!uploadData.secure_url) {
      throw new Error("No URL returned from Cloudinary");
    }

    const pdfUrl = uploadData.secure_url;
    const pageCount = uploadData.pages || 1;

    console.log(`PDF uploaded with ${pageCount} pages`);

    // Generate image URLs for each page using Cloudinary's fetch transformation
    const imageUrls: string[] = [];
    for (let i = 1; i <= pageCount; i++) {
      const pageImageUrl = `https://res.cloudinary.com/djlqm8zvt/image/fetch/fl_getpage.${i}/f_jpg/q_auto/${encodeURIComponent(pdfUrl)}`;
      imageUrls.push(pageImageUrl);
    }

    console.log(`Generated ${imageUrls.length} image URLs from PDF`);
    return imageUrls;
  } catch (error) {
    console.error("PDF extraction error:", error);
    throw new Error("Failed to extract images from PDF");
  }
}
