
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  const { name, phone, email, org, location, description } = req.body || {};

  if (!name || !phone || !email) {
    return res.status(400).json({
      message: "Missing required fields",
    });
  }

  // Escape user input before inserting it into HTML.
  const escapeHtml = (value) =>
    String(value || "N/A").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  try {
    const { data, error } = await resend.emails.send({
      from: "Springle Robotics <info@mail.springlerobotics.com.au>",
      to: ["Info@springlerobotics.com.au"],
      replyTo: email,
      subject: "New Consultation Request - Springle Robotics",

      text: `
Name: ${name}
Phone: ${phone}
Email: ${email}
Company: ${org || "N/A"}
Location: ${location || "N/A"}
Message: ${description || "N/A"}
      `,

      html: `
        <h2>New Consultation Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(org)}</p>
        <p><strong>Location:</strong> ${escapeHtml(location)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(description)}</p>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);

      return res.status(500).json({
        message: "Failed to send email",
      });
    }

    console.log("Resend email accepted:", data?.id);

    return res.status(200).json({
      message: "Enquiry sent successfully",
    });

  } catch (error) {
    console.error("Resend unexpected error:", error);

    return res.status(500).json({
      message: "Failed to send email",
    });
  }
}
