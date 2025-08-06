import geminiService from "../services/geminiService.js";
import { generatePdf } from "../services/pdfService.js";
import fs from 'fs'; // Import Node.js file system module
import path from 'path'; // Import Node.js path module

export const generateReport = async (req, res, next) => {
  try {
    const {fullName, gender,dob, phoneNumber } = req.body;
console.log(fullName,gender, dob, phoneNumber);

    const reportContent = await geminiService.generateNumerologyReport(fullName, gender, dob, phoneNumber);
   console.log("-----------------------------------------------------------------------------------");
    
    console.log(reportContent, "This is the response from backend");
    console.log("-----------------------------------------------------------------------------------");
    
    // The filePath is now handled internally by generatePdf
    // const fileName = `numerology_report_${fullName.replace(/\s/g, '_')}_${Date.now()}.pdf`;
    // const filePath = path.join(process.cwd(), 'pdfReports', fileName); // This line is no longer needed here

    generatePdf(reportContent, { fullName, gender, dob, phoneNumber }, (err, pathGenerated) => {
      if (err) {
        console.error("Error generating PDF:", err);
        return next(err);
      }
      console.log(`PDF generated and saved to: ${pathGenerated}`);

      // Extract fileName from pathGenerated for Content-Disposition header
      const fileName = path.basename(pathGenerated);

      // 1. Set response headers for PDF download
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

      // 2. Stream the PDF file to the response
      const fileStream = fs.createReadStream(pathGenerated);
      fileStream.pipe(res);
      console.log(`PDF response sent to user for file: ${fileName}`);

      // 3. Clean up: Delete the PDF file after it has been sent (optional but recommended)
      // fileStream.on('end', () => {
      //   fs.unlink(pathGenerated, (unlinkErr) => {
      //     if (unlinkErr) console.error('Error deleting temporary PDF file:', unlinkErr);
      //     else console.log(`Temporary PDF file deleted: ${pathGenerated}`);
      //   });
      // });

      // fileStream.on('error', (streamErr) => {
      //   console.error('Error streaming PDF file:', streamErr);
      //   next(streamErr);
      // });

    });

  } catch (err) {
    next(err);
  }
};