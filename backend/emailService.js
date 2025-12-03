import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create email transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT, 10),
  secure: true, // true for 465 (SSL), false for 587 (TLS)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  },
  logger: true,
  debug: true
});

// Verify transporter configuration on startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email configuration error:', error);
  } else {
    console.log('✅ Email transporter configured successfully');
  }
});

/**
 * Send contact form email to admin
 * @param {Object} contactData - Contact form data from client
 */
export async function sendContactEmail(contactData) {
  const {
    fullName,
    phone,
    email,
    city,
    location,
    intent,
    budget,
    message,
    submittedAt
  } = contactData;

  // Admin email template
  const adminMailOptions = {
    from: process.env.EMAIL_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: `🏘️ New Consultation Request from ${fullName}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
          .header { background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; margin: -20px -20px 20px -20px; }
          .header h2 { margin: 0; font-size: 24px; }
          .section { margin: 15px 0; }
          .section-title { font-weight: 600; color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 8px; margin-bottom: 10px; }
          .info-row { display: flex; margin: 8px 0; }
          .label { font-weight: 600; width: 140px; color: #2c3e50; }
          .value { flex: 1; color: #555; }
          .badge { display: inline-block; background: #3498db; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
          .message-box { background: #f8f9fa; padding: 12px; border-left: 4px solid #3498db; border-radius: 4px; }
          .footer { background: #f8f9fa; padding: 15px; border-radius: 0 0 8px 8px; margin: 20px -20px -20px -20px; font-size: 12px; color: #777; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>✨ New Consultation Request</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">AapkiZameen Contact Form Submission</p>
          </div>

          <div class="section">
            <div class="section-title">Personal Information</div>
            <div class="info-row">
              <span class="label">Full Name:</span>
              <span class="value"><strong>${fullName}</strong></span>
            </div>
            <div class="info-row">
              <span class="label">Phone:</span>
              <span class="value"><strong>${phone}</strong></span>
            </div>
            <div class="info-row">
              <span class="label">Email:</span>
              <span class="value">${email}</span>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Location & Preferences</div>
            <div class="info-row">
              <span class="label">Current Location:</span>
              <span class="value">${city}</span>
            </div>
            <div class="info-row">
              <span class="label">Interested Area:</span>
              <span class="value">${location}</span>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Property Details</div>
            <div class="info-row">
              <span class="label">Buying Intent:</span>
              <span class="value"><span class="badge">${intent.toUpperCase()}</span></span>
            </div>
            <div class="info-row">
              <span class="label">Budget Range:</span>
              <span class="value">${budget || 'Not specified'}</span>
            </div>
          </div>

          ${message && message.trim() !== '' ? `
            <div class="section">
              <div class="section-title">Additional Message</div>
              <div class="message-box">
                ${message.replace(/\n/g, '<br>')}
              </div>
            </div>
          ` : ''}

          <div class="section">
            <div class="section-title">Submission Details</div>
            <div class="info-row">
              <span class="label">Submitted On:</span>
              <span class="value">${new Date(submittedAt).toLocaleString('en-IN')}</span>
            </div>
            <div class="info-row">
              <span class="label">Consent:</span>
              <span class="value">✓ Given</span>
            </div>
          </div>

          <div class="footer">
            <p>This is an automated notification from AapkiZameen. Please respond to the customer at the earliest convenience.</p>
            <p>© ${new Date().getFullYear()} AapkiZameen. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
New Consultation Request
═══════════════════════════════════

Personal Information:
Name: ${fullName}
Phone: ${phone}
Email: ${email}

Location & Preferences:
Current Location: ${city}
Interested Area: ${location}

Property Details:
Buying Intent: ${intent}
Budget Range: ${budget || 'Not specified'}

${message ? `Additional Message:\n${message}\n` : ''}

Submitted On: ${new Date(submittedAt).toLocaleString('en-IN')}
    `
  };

  // Customer confirmation email template (if email provided)
  const customerMailOptions = email && email !== 'Not provided' ? {
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'We received your AapkiZameen consultation request!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: center; }
          .header h2 { margin: 0; font-size: 24px; }
          .section { margin: 20px 0; }
          .btn { display: inline-block; background: #3498db; color: white; padding: 12px 24px; border-radius: 4px; text-decoration: none; margin-top: 15px; }
          .footer { background: #f8f9fa; padding: 15px; border-radius: 4px; margin-top: 20px; font-size: 12px; color: #777; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Thank You, ${fullName}! 🎉</h2>
          </div>

          <div class="section">
            <p>We've received your consultation request for AapkiZameen!</p>
            <p>Our expert team is reviewing your information and will contact you shortly at <strong>${phone}</strong>.</p>
            
            <h3 style="color: #2c3e50; margin-top: 20px;">What's Next?</h3>
            <ul style="color: #555;">
              <li>Our team will contact you within 24-48 hours</li>
              <li>We'll discuss your property needs in detail</li>
              <li>Get personalized recommendations and guidance</li>
            </ul>
          </div>

          <div class="section" style="background: #f8f9fa; padding: 15px; border-radius: 4px; border-left: 4px solid #3498db;">
            <h4 style="margin-top: 0; color: #2c3e50;">Your Request Summary:</h4>
            <p style="margin: 8px 0;"><strong>Looking in:</strong> ${location}</p>
            <p style="margin: 8px 0;"><strong>Intent:</strong> ${intent.toUpperCase()}</p>
            <p style="margin: 8px 0;"><strong>Budget:</strong> ${budget || 'To be discussed'}</p>
          </div>

          <div class="footer">
            <p>For urgent inquiries, you can also reach us at our support email.</p>
            <p>© ${new Date().getFullYear()} AapkiZameen. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
Dear ${fullName},

Thank you for reaching out to AapkiZameen!

We've received your consultation request and our expert team will contact you shortly at ${phone}.

Your Request Summary:
- Looking in: ${location}
- Intent: ${intent}
- Budget: ${budget || 'To be discussed'}

We look forward to helping you find the perfect property!

Best regards,
AapkiZameen Team
    `
  } : null;

  try {
    console.log('📧 Attempting to send admin email to:', adminMailOptions.to);
    // Send email to admin
    const adminResponse = await transporter.sendMail(adminMailOptions);
    console.log('✅ Admin notification sent successfully');
    console.log('📮 Message ID:', adminResponse.messageId);

    // Send confirmation email to customer if email provided
    if (customerMailOptions) {
      console.log('📧 Attempting to send customer email to:', customerMailOptions.to);
      const customerResponse = await transporter.sendMail(customerMailOptions);
      console.log('✅ Customer confirmation sent successfully');
      console.log('📮 Message ID:', customerResponse.messageId);
    }

    return true;
  } catch (error) {
    console.error('❌ Email sending error:', error);
    console.error('Error details:', error.response || error.message);
    throw new Error(`Failed to send email: ${error.message}`);
  }
}
