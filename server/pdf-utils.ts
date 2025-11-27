import PDFImage from 'pdf-image';
import fs from 'fs';
import path from 'path';

export async function extractImagesFromPDF(filePath: string): Promise<Buffer[]> {
  try {
    const pdfImage = new PDFImage(filePath);
    const numberOfPages = await pdfImage.numberOfPages();
    const imageBuffers: Buffer[] = [];

    for (let i = 1; i <= numberOfPages; i++) {
      try {
        const imagePath = await pdfImage.convert(i);
        const imageBuffer = fs.readFileSync(imagePath);
        imageBuffers.push(imageBuffer);
        fs.unlinkSync(imagePath); // Clean up temporary file
      } catch (err) {
        console.error(`Failed to extract page ${i}:`, err);
      }
    }

    return imageBuffers;
  } catch (error) {
    console.error('PDF extraction error:', error);
    throw new Error('Failed to extract images from PDF');
  }
}
