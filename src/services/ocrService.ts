import { createWorker, Worker } from 'tesseract.js';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

let worker: Worker | null = null;

const getWorker = async (): Promise<Worker> => {
  if (worker) return worker;
  worker = await createWorker('eng', 1, {
    logger: () => {}, 
    errorHandler: () => {}
  });
  return worker;
};

export const extractTextFromImage = async (filePath: string): Promise<{ text: string; confidence: number }> => {
  const processedPath = path.join(path.dirname(filePath), 'processed-' + path.basename(filePath));
  
  try {
    // 1. High-Performance Preprocessing with Sharp
    await sharp(filePath)
      .resize(2500) 
      .grayscale()
      .sharpen()
      .threshold(180) 
      .toFile(processedPath);

    // 2. Use Cached Tesseract Worker (Zero startup latency)
    const ocrWorker = await getWorker();
    const ret = await ocrWorker.recognize(processedPath);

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
    if (fs.existsSync(processedPath)) fs.unlinkSync(processedPath);
    throw new Error('Failed to extract text from image');
  }
};
