import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOG_DIR = path.join(__dirname, '..', 'data');
const EMAIL_LOG = path.join(LOG_DIR, 'emails.log');

function logEmailLocally(lead) {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }

  const emailContent = `
=========================================
EMAIL DISPATCH ALERT (MOCK SMTP SERVICE)
Timestamp: ${new Date().toISOString()}
To: sales@royalwaterproject.com, info@royalwaterproject.com
Subject: NEW SALES LEAD REGISTRATION - ${lead.lead_id}

Hello Sales Team,

A new corporate prospect has registered to download a technical brochure.

Prospect Details:
- Lead ID: ${lead.lead_id}
- Full Name: ${lead.full_name}
- Company: ${lead.company_name}
- Contact Email: ${lead.email}
- Contact Phone: ${lead.mobile}
- Location: ${lead.location.city}, ${lead.location.state}
- Product Category Interest: ${lead.product_interest}
- Brochure File Target: ${lead.brochure_id}
- Page Source URL: ${lead.source_url}

Administrative follow-up notes:
${lead.notes}

Please login to the Staff Portal to process this prospect.
=========================================
`;

  fs.appendFileSync(EMAIL_LOG, emailContent, 'utf8');
  console.log(`[Mock Mailer] Saved email notification alert in data/emails.log for lead ${lead.lead_id}`);
}

const Mailer = {
  async sendLeadNotification(lead) {
    // Check if SMTP environment variables are present
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
    
    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
      try {
        // Dynamically import nodemailer if available
        const nodemailer = await import('nodemailer');
        
        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: parseInt(SMTP_PORT || '587'),
          secure: false, // true for 465, false for other ports
          auth: {
            user: SMTP_USER,
            pass: SMTP_PASS
          }
        });

        const mailOptions = {
          from: '"Royal Water Project Notifications" <no-reply@royalwaterproject.com>',
          to: 'sales@royalwaterproject.com, info@royalwaterproject.com',
          subject: `NEW SALES LEAD REGISTRATION - ${lead.lead_id}`,
          text: `
A new corporate prospect has registered.

Lead ID: ${lead.lead_id}
Name: ${lead.full_name}
Company: ${lead.company_name}
Email: ${lead.email}
Phone: ${lead.mobile}
Location: ${lead.location.city}, ${lead.location.state}
Product: ${lead.product_interest}
Brochure: ${lead.brochure_id}

Please login to the Admin Portal to review.
`
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(`[SMTP Mailer] Real email sent: ${info.messageId}`);
        logEmailLocally(lead);
      } catch (err) {
        console.error('[SMTP Mailer] Error dispatching SMTP mail, falling back to local file logs:', err);
        logEmailLocally(lead);
      }
    } else {
      // Local development fallback
      logEmailLocally(lead);
    }
  }
};

export default Mailer;
