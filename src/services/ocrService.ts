import Tesseract from 'tesseract.js';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

export const extractTextFromImage = async (filePath: string): Promise<{ text: string; confidence: number }> => {
  const processedPath = path.join(path.dirname(filePath), 'processed-' + path.basename(filePath));
  
  try {
    // 1. Preprocessing with Sharp (high contrast for handwriting)
    await sharp(filePath)
      .resize(2500) // Even larger upscale
      .grayscale()
      .sharpen()
      .threshold(180) // Convert to high-contrast black and white
      .toFile(processedPath);

    // 2. Tesseract OCR with suppressed logs
    const worker = await Tesseract.createWorker('eng', 1, {
      logger: () => {}, // Disable progress logging
      errorHandler: () => {} // Disable error noise
    });
    const ret = await worker.recognize(processedPath);
    await worker.terminate();

    // Cleanup processed file
    if (fs.existsSync(processedPath)) {
      fs.unlinkSync(processedPath);
    }

    return {
      text: ret.data.text,
      confidence: ret.data.confidence,
    };
  } catch (error) {
    console.error('OCR Error:', error);
    // Cleanup on error
    if (fs.existsSync(processedPath)) {
      fs.unlinkSync(processedPath);
    }
    throw new Error('Failed to extract text from image');
  }
};
