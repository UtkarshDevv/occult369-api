import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import pdf from 'html-pdf-node';

// Alternative PDF generation using pdfkit (pure JavaScript, no system dependencies)
export const generatePdfWithPdfKit = async (reportContent, userDetails, filePath, callback) => {
  try {
    const { fullName, dob, gender, phoneNumber } = userDetails;
    const formattedDob = (dob && typeof dob === 'string') ? dob.split('T')[0] : 'N/A';
    const displayGender = gender || 'N/A';
    const displayMobile = phoneNumber || 'N/A';

    console.log(userDetails, "This is the user details in PDF generation");
    

    // Create PDF document
    const doc = new PDFDocument({
      size: 'A4',
      margins: {
        top: 50,
        bottom: 50,
        left: 50,
        right: 50
      }
    });

    // Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Create write stream
    const writeStream = fs.createWriteStream(filePath);
    doc.pipe(writeStream);

    // Add content to PDF
    doc.fontSize(24)
       .font('Helvetica-Bold')
       .text('Premium Numerology Report', { align: 'center' })
       .moveDown();

    doc.fontSize(16)
       .font('Helvetica')
       .text(`Generated for: ${fullName || 'N/A'}`, { align: 'center' })
       .moveDown();

    // Add user details
    doc.fontSize(12)
       .text(`Date of Birth: ${formattedDob}`)
       .text(`Gender: ${displayGender}`)
       .text(`Mobile: ${displayMobile}`)
       .moveDown();

    // Add report content
    doc.fontSize(14)
       .font('Helvetica-Bold')
       .text('Report Content:', { underline: true })
       .moveDown();

    doc.fontSize(11)
       .font('Helvetica')
       .text(reportContent, { align: 'justify' });

    // Finalize PDF
    doc.end();

    writeStream.on('finish', () => {
      console.log(`PDF generated and saved to: ${filePath}`);
      callback(null, filePath);
    });

    writeStream.on('error', (err) => {
      console.error('Error writing PDF:', err);
      callback(err);
    });

  } catch (error) {
    console.error('PDF generation error:', error);
    callback(error);
  }
};

// Main PDF generation function with fallback
export const generatePdf = async (reportContent, userDetails, callback) => {
  const reportsDirPath = 'D:\\office\\utkarsh\\Occult365\\occult369-api\\occult369-api\\services\\pdfReports';
  const fileName = `numerology_report_${userDetails.fullName.replace(/\s/g, '_')}_${userDetails.dob}.pdf`;
  const filePath = path.join(reportsDirPath, fileName);

  try {
    // 1. Generate HTML string
    const htmlContent = generateStylishHTML(reportContent, userDetails);

    // 2. Create the HTML-to-PDF document object
    const file = { content: htmlContent };

    const options = {
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0.75in',
        right: '0.75in',
        bottom: '1in',
        left: '0.75in'
      },
      // Non-root user options - minimal requirements
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-first-run',
        '--disable-extensions',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-features=TranslateUI',
        '--disable-ipc-flooding-protection'
      ]
    };

    // 3. Generate the PDF buffer
    const pdfBuffer = await pdf.generatePdf(file, options);

    // 4. Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // 5. Write to file
    fs.writeFile(filePath, pdfBuffer, (err) => {
      if (err) {
        console.error('Error saving PDF:', err);
        return callback(err);
      }
      console.log(`PDF generated and saved to: ${filePath}`);
      callback(null, filePath);
    });

  } catch (error) {
    console.error('HTML-PDF generation failed, trying PDFKit fallback:', error);
    
    // Fallback to PDFKit if html-pdf-node fails
    try {
      await generatePdfWithPdfKit(reportContent, userDetails, filePath, callback);
    } catch (fallbackError) {
      console.error('PDFKit fallback also failed:', fallbackError);
      callback(fallbackError);
    }
  }
};

function generateStylishHTML(reportContent, userDetails) {
  const { fullName, dob, gender, phoneNumber} = userDetails;
  const formattedDob = (dob && typeof dob === 'string') ? dob.split('T')[0] : 'N/A';
  const displayGender = gender || 'N/A';
  const displayMobile = phoneNumber || 'N/A';

  // Process report content
  const { indexItems, processedContent } = processReportContent(reportContent);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Premium Numerology Report - ${fullName}</title>
    <style>
        /* Fallback fonts for server environments */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.7;
            color: #1f2937;
            background: #ffffff;
            font-size: 11pt;
        }

        .page {
            min-height: 100vh;
            padding: 40px 30px 60px 30px;
            page-break-after: always;
        }

        .cover-page {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .cover-page::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
            animation: rotate 20s linear infinite;
        }

        @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .cover-content {
            position: relative;
            z-index: 2;
        }

        .cover-title {
            font-family: 'Playfair Display', serif;
            font-size: 48px;
            font-weight: 700;
            margin-bottom: 20px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .cover-subtitle {
            font-size: 24px;
            font-weight: 300;
            margin-bottom: 40px;
            opacity: 0.9;
        }

        .user-info-card {
            background: rgba(255,255,255,0.15);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 30px;
            margin: 40px 0;
            border: 1px solid rgba(255,255,255,0.2);
            box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }

        .user-info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }

        .info-item {
            text-align: left;
        }

        .info-label {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            opacity: 0.8;
            margin-bottom: 5px;
        }

        .info-value {
            font-size: 18px;
            font-weight: 600;
        }

        .index-page {
            background: #f8fafc;
        }

        .index-title {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
            font-weight: 600;
            color: #1e40af;
            margin-bottom: 30px;
            text-align: center;
            position: relative;
        }

        .index-title::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: 3px;
            background: linear-gradient(90deg, #6366f1, #8b5cf6);
            border-radius: 2px;
        }

        .index-items {
            background: white;
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            border: 1px solid #e5e7eb;
        }

        .index-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 0;
            border-bottom: 1px solid #f3f4f6;
            font-size: 13px;
        }

        .index-item:last-child {
            border-bottom: none;
        }

        .index-item-title {
            font-weight: 500;
            color: #374151;
        }

        .index-item-page {
            color: #6b7280;
            font-weight: 600;
        }

        .content-page {
            background: white;
        }

        h1 {
            font-family: 'Playfair Display', serif;
            font-size: 32px;
            font-weight: 600;
            color: #1e40af;
            margin-bottom: 25px;
            text-align: center;
        }

        h2 {
            font-family: 'Playfair Display', serif;
            font-size: 24px;
            font-weight: 600;
            color: #1e40af;
            margin: 35px 0 20px 0;
            padding: 15px 20px;
            background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
            border-left: 5px solid #3b82f6;
            border-radius: 8px;
            position: relative;
            page-break-before: always;
            page-break-after: avoid;
        }

        h2::before {
            content: '';
            position: absolute;
            top: 0;
            right: 0;
            width: 50px;
            height: 100%;
            background: linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.1) 100%);
            border-radius: 0 8px 8px 0;
        }

        h3 {
            font-size: 18px;
            font-weight: 600;
            color: #7c3aed;
            margin: 25px 0 15px 0;
            padding: 10px 15px;
            background: #faf5ff;
            border-left: 3px solid #8b5cf6;
            border-radius: 5px;
            page-break-after: avoid;
        }

        p {
            margin-bottom: 15px;
            text-align: justify;
            text-indent: 20px;
        }

        .highlight-box {
            background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
            border: 1px solid #0ea5e9;
            border-radius: 10px;
            padding: 20px;
            margin: 20px 0;
            position: relative;
            page-break-inside: avoid;
        }

        .highlight-box::before {
            content: '✨';
            position: absolute;
            top: -10px;
            left: 20px;
            background: #0ea5e9;
            color: white;
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 12px;
        }

        ul {
            margin: 15px 0;
            padding-left: 0;
            page-break-inside: avoid;
        }

        li {
            background: #f8fafc;
            margin: 10px 0;
            padding: 15px 20px;
            border-left: 4px solid #10b981;
            border-radius: 0 8px 8px 0;
            position: relative;
            list-style: none;
            page-break-inside: avoid;
        }

        li::before {
            content: '▸';
            color: #10b981;
            font-weight: bold;
            margin-right: 10px;
        }

        .number-badge {
            display: inline-block;
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-weight: 600;
            font-size: 14px;
            margin: 0 5px;
        }

        .karmic-lesson {
            background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
            border: 1px solid #f59e0b;
            border-radius: 10px;
            padding: 15px;
            margin: 15px 0;
            page-break-inside: avoid;
        }

        .soul-urge {
            background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
            border: 1px solid #ec4899;
            border-radius: 10px;
            padding: 15px;
            margin: 15px 0;
            page-break-inside: avoid;
        }

        .expression-number {
            background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
            border: 1px solid #10b981;
            border-radius: 10px;
            padding: 15px;
            margin: 15px 0;
            page-break-inside: avoid;
        }

        strong {
            color: #1e40af;
            font-weight: 600;
        }

        hr {
            border: none;
            height: 2px;
            background: linear-gradient(90deg, transparent 0%, #6366f1 50%, transparent 100%);
            margin: 30px 0;
        }

        .decorative-element {
            text-align: center;
            margin: 30px 0;
            font-size: 24px;
            color: #6366f1;
        }

        @media print {
            .page {
                page-break-after: always;
            }
            
            body {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
            
            h2 {
                page-break-before: always;
                page-break-after: avoid;
            }
            
            h3 {
                page-break-after: avoid;
            }
            
            .highlight-box,
            .karmic-lesson,
            .soul-urge,
            .expression-number,
            ul,
            li {
                page-break-inside: avoid;
            }
            
            p {
                page-break-inside: avoid;
                orphans: 3;
                widows: 3;
            }
        }
    </style>
</head>
<body>
    <div class="page cover-page">
        <div class="cover-content">
            <h1 class="cover-title">Premium Numerology Report</h1>
            <p class="cover-subtitle">Discover Your Unique Energetic Blueprint</p>
            
            <div class="user-info-card">
                <div class="user-info-grid">
                    <div class="info-item">
                        <div class="info-label">Full Name</div>
                        <div class="info-value">${fullName || 'N/A'}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Date of Birth</div>
                        <div class="info-value">${formattedDob}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Gender</div>
                        <div class="info-value">${displayGender}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Mobile Number</div>
                        <div class="info-value">${displayMobile}</div>
                    </div>
                </div>
            </div>
            
            <p style="font-size: 16px; opacity: 0.9; margin-top: 40px;">
                Generated by Occult369 API<br>
                <span style="font-size: 14px; opacity: 0.7;">Your Personal Journey to Self-Discovery</span>
            </p>
        </div>
    </div>

    <div class="page index-page">
        <h1 class="index-title">Table of Contents</h1>
        <div class="index-items">
            ${indexItems}
        </div>
    </div>

    <div class="page content-page">
        <div class="decorative-element">✦ ◆ ✦</div>
        ${processedContent}
        <div class="decorative-element">✦ ◆ ✦</div>
    </div>
</body>
</html>`;
}

function processReportContent(reportContent) {
  let indexItems = '';
  let processedContent = '';
  let sectionCounter = 0;
  let inList = false;

  const stripMarkdownChars = (text) => {
    return text.replace(/#/g, '').replace(/\*/g, '').trim();
  };

  const stripHtmlTags = (text) => {
    return text.replace(/<[^>]*>/g, '').trim();
  };

  const lines = reportContent.split('\n');

  lines.forEach(line => {
    const originalLine = line.trim();
    
    // Check for HTML h2 tags
    if (originalLine.includes('<h2>') && originalLine.includes('</h2>')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      sectionCounter++;
      
      // Extract text between h2 tags
      const h2Match = originalLine.match(/<h2>(.*?)<\/h2>/);
      if (h2Match) {
        const headingText = stripHtmlTags(h2Match[1]);
        
        indexItems += `
          <div class="index-item">
            <span class="index-item-title">${sectionCounter}. ${headingText}</span>
            <span class="index-item-page">Page ${sectionCounter + 2}</span>
          </div>
        `;
        
        processedContent += `<h2>${sectionCounter}. ${headingText}</h2>`;
      }
    }
    // Check for markdown-style h2 headers (fallback)
    else if (originalLine.startsWith('## ')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      sectionCounter++;
      const headingText = stripMarkdownChars(originalLine.substring(3));
      
      indexItems += `
        <div class="index-item">
          <span class="index-item-title">${sectionCounter}. ${headingText}</span>
          <span class="index-item-page">Page ${sectionCounter + 2}</span>
        </div>
      `;
      
      processedContent += `<h2>${sectionCounter}. ${headingText}</h2>`;
    }
    // Check for HTML h3 tags
    else if (originalLine.includes('<h3>') && originalLine.includes('</h3>')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      const h3Match = originalLine.match(/<h3>(.*?)<\/h3>/);
      if (h3Match) {
        const headingText = stripHtmlTags(h3Match[1]);
        processedContent += `<h3>${headingText}</h3>`;
      }
    }
    // Check for markdown-style h3 headers (fallback)
    else if (originalLine.startsWith('### ')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      const cleanLine = stripMarkdownChars(originalLine);
      processedContent += `<h3>${cleanLine}</h3>`;
    }
    // Handle HTML paragraph tags
    else if (originalLine.includes('<p>') && originalLine.includes('</p>')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      // Extract content and preserve HTML formatting
      processedContent += originalLine;
    }
    // Handle HTML list items
    else if (originalLine.includes('<li>') && originalLine.includes('</li>')) {
      if (!inList) { 
        processedContent += '<ul>'; 
        inList = true; 
      }
      
      const liMatch = originalLine.match(/<li>(.*?)<\/li>/);
      if (liMatch) {
        const cleanLine = liMatch[1];
        
        // Add special styling for different types of content
        if (cleanLine.toLowerCase().includes('expression') || cleanLine.toLowerCase().includes('destiny')) {
          processedContent += `<li class="expression-number">${cleanLine}</li>`;
        } else if (cleanLine.toLowerCase().includes('soul urge')) {
          processedContent += `<li class="soul-urge">${cleanLine}</li>`;
        } else if (cleanLine.toLowerCase().includes('karmic') || cleanLine.toLowerCase().includes('missing')) {
          processedContent += `<li class="karmic-lesson">${cleanLine}</li>`;
        } else {
          processedContent += `<li>${cleanLine}</li>`;
        }
      }
    }
    // Handle markdown-style list items (fallback)
    else if (originalLine.startsWith('*   ') || originalLine.startsWith('- ')) {
      if (!inList) { 
        processedContent += '<ul>'; 
        inList = true; 
      }
      
      const cleanLine = stripMarkdownChars(originalLine);
      
      // Add special styling for different types of content
      if (cleanLine.toLowerCase().includes('expression') || cleanLine.toLowerCase().includes('destiny')) {
        processedContent += `<li class="expression-number">${cleanLine}</li>`;
      } else if (cleanLine.toLowerCase().includes('soul urge')) {
        processedContent += `<li class="soul-urge">${cleanLine}</li>`;
      } else if (cleanLine.toLowerCase().includes('karmic') || cleanLine.toLowerCase().includes('missing')) {
        processedContent += `<li class="karmic-lesson">${cleanLine}</li>`;
      } else {
        processedContent += `<li>${cleanLine}</li>`;
      }
    }
    // Handle HTML section tags
    else if (originalLine.includes('<section>')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      processedContent += originalLine;
    }
    else if (originalLine.includes('</section>')) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      processedContent += originalLine;
    }
    // Handle other HTML content
    else if (originalLine.includes('<') && originalLine.includes('>')) {
      // Pass through other HTML content as-is
      processedContent += originalLine;
    }
    // Handle horizontal rules
    else if (originalLine.trim() === '---') {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      processedContent += `<hr>`;
    }
    // Handle regular text content
    else if (originalLine.length > 0) {
      if (inList) { 
        processedContent += '</ul>'; 
        inList = false; 
      }
      
      // Clean the line and add number badges for important numbers
      const cleanLine = stripHtmlTags(originalLine);
      let styledLine = cleanLine;
      styledLine = styledLine.replace(/\b(\d+\/\d+|\d+)\b/g, '<span class="number-badge">$1</span>');
      
      // Add highlight boxes for important sections
      if (cleanLine.toLowerCase().includes('expression number') || 
          cleanLine.toLowerCase().includes('soul urge') || 
          cleanLine.toLowerCase().includes('birth number')) {
        processedContent += `<div class="highlight-box"><p>${styledLine}</p></div>`;
      } else {
        processedContent += `<p>${styledLine}</p>`;
      }
    }
  });

  if (inList) { 
    processedContent += '</ul>'; 
  }

  return { indexItems, processedContent };
}