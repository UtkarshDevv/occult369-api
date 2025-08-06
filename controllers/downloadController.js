// downloadController.js
import path from 'path';
import fs from 'fs';

// Define the base directory where your downloadable files are stored.
const DOWNLOAD_BASE_DIR = path.join(process.cwd(), 'services', 'pdfReports');

/**
 * Controller function to handle file downloads by filename.
 * Expects a 'filename' query parameter in the request.
 * e.g., GET /download?filename=my_document.pdf
 */
export const downloadFile = (req, res, next) => {
  try {
    const requestedFileName = req.query.filename;

    if (!requestedFileName) {
      console.warn('Download request missing filename parameter.');
      return res.status(400).send('Filename parameter is required.');
    }

    const sanitizedFileName = path.basename(requestedFileName);
    const filePath = path.join(DOWNLOAD_BASE_DIR, sanitizedFileName);

    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return res.status(404).send('File not found.');
    }

    const mimeType = getMimeType(filePath);
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${sanitizedFileName}"`);

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

    fileStream.on('error', (streamErr) => {
      console.error(`Error streaming file ${filePath}:`, streamErr);
      next(streamErr);
    });

  } catch (err) {
    console.error('An unexpected error occurred in downloadFile:', err);
    next(err);
  }
};

/**
 * Controller function to handle report downloads by name.
 * Expects a 'name' query parameter in the request.
 * e.g., GET /report?name=Utkarsh
 */
export const downloadReport = (req, res, next) => {
  try {
    const requestedName = req.query.name;

    if (!requestedName) {
      console.warn('Download request missing name parameter.');
      return res.status(400).send('Name parameter is required.');
    }

    const files = fs.readdirSync(DOWNLOAD_BASE_DIR);
    const reportFile = files.find(file => file.includes(requestedName));

    if (!reportFile) {
      return res.status(404).send('Report not found.');
    }

    const sanitizedFileName = path.basename(reportFile);
    const filePath = path.join(DOWNLOAD_BASE_DIR, sanitizedFileName);

    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return res.status(404).send('File not found.');
    }

    const mimeType = getMimeType(filePath);
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${sanitizedFileName}"`);

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

    fileStream.on('error', (streamErr) => {
      console.error(`Error streaming file ${filePath}:`, streamErr);
      next(streamErr);
    });

  } catch (err) {
    console.error('An unexpected error occurred in downloadReport:', err);
    next(err);
  }
};


/**
 * Helper function to get MIME type based on file extension.
 */
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.pdf': return 'application/pdf';
    case '.txt': return 'text/plain';
    case '.png': return 'image/png';
    case '.jpg':
    case '.jpeg': return 'image/jpeg';
    case '.zip': return 'application/zip';
    default: return 'application/octet-stream';
  }
}
