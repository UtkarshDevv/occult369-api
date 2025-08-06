import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});


// Remove the import for generatePdf, as this service should not be calling it
// import { generatePdf } from "./pdfService.js";


export default {
  generateNumerologyReport: async (fullName, gender, dob, phoneNumber) => {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      // contents: `Generate a detailed numerology report for ${fullName}, born ${dob} ${gender}. Include insights on her Name Detail, Date of Birth characteristics, Life Path, Expression, Motivation Numbers, financial outlook, vocational path, health, relationships, lucky elements (days, colors, gems), important life years, and an overview of her birth chart's unique aspects like repetitive/missing numbers and their remedies. Specifically, *analyze the compatibility of the phone number ${phoneNumber}*. Conclude with predictions for the next 5 years and practical remedies like Yantra, Bracelet, Signature, Business Card, and compatibility analyses for Name and Mobile Number. Please format the response as a comprehensive markdown document with clear headings for each section. Ensure the content is illustrative numerological interpretations, not actual predictions.`,
      // contents: `say hello to ${fullName}, ${dob}, ${gender},`
      contents: `Generate a detailed numerology report for **${fullName}**, born on **${dob}**, and identified as **${gender}**. The report should be spiritual, insightful, yet professional—suitable for client-facing HTML output. Format the entire response in HTML, using clean semantic tags like <section>, <h2>, <h3>, <ul>, <li>, and <p>.

Do not include any Markdown. Ensure the content is rich, styled structurally (not visually), and can be embedded into a web app, PDF generator, or email.

Use symbolic numerological interpretations and avoid rigid predictions. Cover the following sections in deep detail:

---

<section>
  <h2>1. Name Numerology Analysis</h2>
  <p>Analyze the full name '${fullName}' using Pythagorean numerology. Break down each letter’s number and explain:</p>
  <ul>
    <li><strong>Expression (Destiny) Number:</strong> Life direction, purpose, and traits.</li>
    <li><strong>Soul Urge Number:</strong> Inner desires and motivations.</li>
    <li><strong>Personality Number:</strong> Outward traits and first impression.</li>
    <li><strong>Hidden Passion:</strong> Dominant digit(s) and their influence.</li>
    <li><strong>Karmic Lessons:</strong> Missing numbers and qualities to develop.</li>
    <li><strong>Karmic Debt:</strong> If present (13, 14, 16, 19), explain their symbolic weight.</li>
    <li><strong>Balance Number:</strong> How one reacts to challenges.</li>
  </ul>
</section>

<section>
  <h2>2. Date of Birth Analysis</h2>
  <p>Based on the full birth date '${dob}', provide:</p>
  <ul>
    <li><strong>Birth Number:</strong> Personality traits based on the day of birth.</li>
    <li><strong>Life Path Number:</strong> Life journey, key lessons, and direction.</li>
    <li><strong>Birthday Grid (Lo Shu or Pythagorean):</strong> Show distribution of digits 1–9 and interpret:
      <ul>
        <li>Repeated digits (strengths)</li>
        <li>Missing digits (growth areas)</li>
      </ul>
    </li>
    <li><strong>Pinnacle Cycles & Challenges:</strong> Four major life phases and associated spiritual challenges.</li>
    <li><strong>Maturity Number:</strong> Soul development as one ages.</li>
  </ul>
</section>

<section>
  <h2>3. Personal Insights</h2>
  <p>Offer intuitive analysis of the individual’s lifestyle, behavior, and destiny based on core numbers:</p>
  <ul>
    <li><strong>Career Path:</strong> Professions aligned with vibrational strengths.</li>
    <li><strong>Financial Energies:</strong> Flow, blockages, and tendencies.</li>
    <li><strong>Health Patterns:</strong> Energetic imbalances or sensitivity.</li>
    <li><strong>Relationships:</strong> Emotional nature, compatibility dynamics.</li>
    <li><strong>Spiritual Purpose:</strong> Soul-level themes and karmic mission.</li>
  </ul>
</section>

<section>
  <h2>4. Mobile Number Compatibility</h2>
  <p>Analyze phone number <strong>${phoneNumber}</strong> from a numerology perspective:</p>
  <ul>
    <li><strong>Digit breakdown:</strong> Individual numbers, repeating digits.</li>
    <li><strong>Total sum (Destiny number):</strong> Energetic tone of the phone number.</li>
    <li><strong>First digit (Psychic Number):</strong> Influence on communication and daily life.</li>
    <li><strong>Missing digits:</strong> Gaps in vibrational support.</li>
    <li><strong>Compatibility:</strong> Match with user's Life Path, Expression, and Soul Urge Numbers.</li>
    <li><strong>Energetic Verdict:</strong> Harmonious, neutral, or conflicting — with reasoning.</li>
    <li><strong>Suggestions:</strong> If misaligned, recommend adjustments, spiritual remedies, or alternatives.</li>
  </ul>
</section>

<section>
  <h2>5. Lucky Elements & Vibrational Tools</h2>
  <ul>
    <li><strong>Lucky Days:</strong> Based on Life Path and Expression numbers.</li>
    <li><strong>Favorable Colors:</strong> Symbolism and usage.</li>
    <li><strong>Gemstones:</strong> Recommended crystals or stones and how to wear them.</li>
    <li><strong>Auspicious Directions:</strong> For productivity and harmony.</li>
    <li><strong>Numbers to Avoid:</strong> If any, with spiritual explanation.</li>
  </ul>
</section>

<section>
  <h2>6. Birth Chart Highlights</h2>
  <p>Numerical grid analysis (Lo Shu chart):</p>
  <ul>
    <li><strong>Dominant Numbers:</strong> Overexpressed traits and guidance.</li>
    <li><strong>Missing Numbers:</strong> Energetic voids and remedies.</li>
    <li><strong>Remedies:</strong> Name balancing, behavior, color therapy, yantras.</li>
  </ul>
</section>

<section>
  <h2>7. Five-Year Numerology Forecast</h2>
  <p>Calculate and interpret the Personal Year numbers for the next 5 years:</p>
  <ul>
    <li>Provide symbolic meanings, themes, and advice per year.</li>
    <li>Suggest best focus areas: love, business, health, learning.</li>
    <li>Indicate key opportunities and cautionary periods (symbolically).</li>
  </ul>
</section>

<section>
  <h2>8. Remedies & Alignments</h2>
  <ul>
    <li><strong>Yantras:</strong> Sacred geometry or mantras for vibrational harmony.</li>
    <li><strong>Bracelets or Talismans:</strong> Crystal or metal-based tools.</li>
    <li><strong>Signature Advice:</strong> Modifications in flow or initial usage.</li>
    <li><strong>Business Card Layout:</strong> Tips for name, number, and design alignment.</li>
    <li><strong>Name + Mobile Synergy:</strong> Evaluate and suggest energetic alignment remedies.</li>
  </ul>
</section>

<section>
  <h2>Final Summary</h2>
  <p>Summarize the individual’s spiritual strengths, purpose, and potential. Offer empowering affirmations and insights for living in alignment with their unique numerical blueprint.</p>
</section>

Ensure the tone is uplifting, client-friendly, and rooted in traditional numerological wisdom. Avoid rigid predictions. Format clearly in HTML only.`

    });
    // Remove the generatePdf call from here
    // generatePdf(response.text, "report.pdf", (pdfBuffer) => {
    //   console.log("PDF generated");
    // });
    console.log("response generated");
    console.log("start of response");
    
    return response.text; // Return the raw text content
  }
}; 