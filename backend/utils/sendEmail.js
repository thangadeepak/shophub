import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

console.log("EMAIL_USER =", process.env.EMAIL_USER);
console.log("EMAIL_PASS =", process.env.EMAIL_PASS);
console.log("EMAIL_PASS LENGTH =", process.env.EMAIL_PASS?.length);

// Create a Nodemailer transporter using Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
// Verify connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('✉️ Email transporter verification failed:', error);
  } else {
    console.log('✉️ Email transporter is ready');
  }
});

/**
 * Sends an order confirmation email to the customer.
 * @param {Object} order  - The placed order object from MongoDB
 * @param {Object} user   - The user object { name, email }
 */
export const sendOrderConfirmationEmail = async (order, user) => {
  // Build items HTML table rows
  const itemRows = order.orderItems
    .map(
      (item) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #2a2a3e;">
          <img src="${item.image}" alt="${item.name}"
            style="width:50px;height:50px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:10px;">
          ${item.name}
        </td>
        <td style="padding:10px 0;border-bottom:1px solid #2a2a3e;text-align:center;">${item.qty}</td>
        <td style="padding:10px 0;border-bottom:1px solid #2a2a3e;text-align:right;">$${(item.price * item.qty).toFixed(2)}</td>
      </tr>
    `
    )
    .join('');

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation - ShopHub</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0a0a0f;font-family:'Inter',Arial,sans-serif;color:#f8fafc;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0f;padding:40px 20px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0"
            style="background:linear-gradient(145deg,#12121e,#1a1a2e);border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;max-width:600px;width:100%;">

            <!-- Header -->
            <tr>
              <td style="padding:32px 40px;background:linear-gradient(135deg,#6366f1,#a855f7);text-align:center;">
                <h1 style="margin:0;font-size:28px;font-weight:800;color:#fff;letter-spacing:-0.03em;">ShopHub</h1>
                <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Order Confirmation</p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:36px 40px;">
                <p style="font-size:18px;font-weight:700;margin:0 0 8px;">Hey ${user.name}! 🎉</p>
                <p style="color:#94a3b8;margin:0 0 28px;line-height:1.6;">
                  Your order has been placed successfully. We'll notify you once it's shipped. Here's a summary of your order:
                </p>

                <!-- Order ID & Date -->
                <table width="100%" cellpadding="0" cellspacing="0"
                  style="background:rgba(255,255,255,0.04);border-radius:10px;padding:16px 20px;margin-bottom:28px;">
                  <tr>
                    <td>
                      <p style="margin:0 0 6px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;">Order ID</p>
                      <p style="margin:0;font-family:monospace;font-size:14px;color:#c4b5fd;">${order._id}</p>
                    </td>
                    <td align="right">
                      <p style="margin:0 0 6px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;">Order Date</p>
                      <p style="margin:0;font-size:14px;">${new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </td>
                  </tr>
                </table>

                <!-- Items Table -->
                <p style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#94a3b8;margin:0 0 12px;">Items Ordered</p>
                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                  <thead>
                    <tr style="color:#64748b;font-size:12px;text-transform:uppercase;">
                      <th style="text-align:left;padding-bottom:8px;border-bottom:1px solid #2a2a3e;">Product</th>
                      <th style="text-align:center;padding-bottom:8px;border-bottom:1px solid #2a2a3e;">Qty</th>
                      <th style="text-align:right;padding-bottom:8px;border-bottom:1px solid #2a2a3e;">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemRows}
                  </tbody>
                </table>

                <!-- Total -->
                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                  <tr>
                    <td style="color:#94a3b8;">Shipping</td>
                    <td align="right" style="color:#10b981;font-weight:600;">Free</td>
                  </tr>
                  <tr>
                    <td style="padding-top:12px;font-size:18px;font-weight:800;">Total Amount</td>
                    <td align="right" style="padding-top:12px;font-size:18px;font-weight:800;color:#a78bfa;">$${order.totalPrice.toFixed(2)}</td>
                  </tr>
                </table>

                <!-- Shipping Address -->
                <table width="100%" cellpadding="0" cellspacing="0"
                  style="background:rgba(255,255,255,0.04);border-radius:10px;padding:16px 20px;margin-bottom:28px;">
                  <tr>
                    <td>
                      <p style="margin:0 0 8px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;">Shipping To</p>
                      <p style="margin:0;line-height:1.7;color:#cbd5e1;">
                        ${order.shippingAddress.address}<br>
                        ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}<br>
                        ${order.shippingAddress.country}
                      </p>
                    </td>
                    <td align="right" valign="top">
                      <p style="margin:0 0 8px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:0.05em;">Payment</p>
                      <p style="margin:0;color:#cbd5e1;">${order.paymentMethod}</p>
                    </td>
                  </tr>
                </table>

                <p style="color:#64748b;font-size:14px;line-height:1.6;margin:0;">
                  Thank you for shopping with us! If you have any questions about your order, please contact us at
                  <a href="mailto:${process.env.EMAIL_USER}" style="color:#6366f1;">${process.env.EMAIL_USER}</a>.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:24px 40px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
                <p style="margin:0;color:#64748b;font-size:13px;">© ${new Date().getFullYear()} ShopHub. All rights reserved.</p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;

  const mailOptions = {
    from: `"ShopHub 🛒" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: `✅ Order Confirmed - #${order._id}`,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Order confirmation email sent to ${user.email}`);
  } catch (error) {
    // Log but don't crash the server — email failure is non-critical
    console.error(`Failed to send order confirmation email: ${error.message}`);
  }
};

/**
 * Sends a One-Time Password (OTP) email for authentication.
 * @param {string} email - Recipient email
 * @param {string} otp   - The generated OTP code
 */
export const sendOTPEmail = async (email, otp) => {
  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your One-Time Password - ShopHub</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0a0a0f;font-family:'Inter',Arial,sans-serif;color:#f8fafc;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0f;padding:40px 20px;">
      <tr>
        <td align="center">
          <table width="500" cellpadding="0" cellspacing="0"
            style="background:linear-gradient(145deg,#12121e,#1a1a2e);border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;max-width:500px;width:100%;">
            
            <!-- Header -->
            <tr>
              <td style="padding:32px 40px;background:linear-gradient(135deg,#6366f1,#a855f7);text-align:center;">
                <h1 style="margin:0;font-size:28px;font-weight:800;color:#fff;letter-spacing:-0.03em;">ShopHub</h1>
                <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Verification Code</p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:36px 40px;text-align:center;">
                <p style="font-size:18px;font-weight:700;margin:0 0 16px;text-align:left;color:#fff;">Hello,</p>
                <p style="color:#94a3b8;margin:0 0 28px;line-height:1.6;text-align:left;">
                  Use the verification code below to complete your login or registration. This OTP is valid for 5 minutes.
                </p>

                <!-- OTP Code Display -->
                <div style="background:rgba(99,102,241,0.1);border:1px dashed #6366f1;border-radius:12px;padding:20px;margin-bottom:28px;display:inline-block;letter-spacing:10px;font-size:32px;font-weight:800;color:#a78bfa;font-family:monospace;">
                  ${otp}
                </div>

                <p style="color:#64748b;font-size:13px;line-height:1.6;margin:0;text-align:left;">
                  If you didn't request this verification code, you can safely ignore this email.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:24px 40px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
                <p style="margin:0;color:#64748b;font-size:13px;">© ${new Date().getFullYear()} ShopHub. All rights reserved.</p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;

  const mailOptions = {
    from: `"ShopHub 🛒" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `🔑 Your Verification Code - ${otp}`,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Verification OTP email sent to ${email}`);
  } catch (error) {
    console.error(`Failed to send OTP email: ${error.message}`);
  }
};
