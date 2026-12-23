
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const boards = [
  { id: "petite", name: "Petite Charcuterie Box", price: 15 },
  { id: "small", name: "Small Charcuterie Board", price: 110 },
  { id: "standard", name: "Standard Charcuterie Board", price: 175 },
  { id: "large", name: "Large Charcuterie Board", price: 210 },
];

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const {
      name,
      email,
      phone,
      deliveryDate,
      deliveryTime,
      address,
      apartment,
      city,
      state,
      zip,
      occasion,
      allergies,
      message,
      quantities,
    } = await req.json();

    // VALIDATE REQUIRED FIELDS
    const requiredFields = [
      name,
      email,
      phone,
      deliveryDate,
      deliveryTime,
      address,
      city,
      state,
      zip,
    ];

    if (
      requiredFields.some(
        (value) => typeof value !== "string" || !value.trim()
      )
    ) {
      return Response.json(
        {
          success: false,
          error: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, error: "Invalid email address." },
        { status: 400 }
      );
    }

    // VALIDATE QUANTITIES
    if (!quantities || typeof quantities !== "object") {
      return Response.json(
        { success: false, error: "Invalid board selection." },
        { status: 400 }
      );
    }

    const selectedBoards = boards.map((board) => ({
      ...board,
      quantity: quantities[board.id] ?? 0,
    }));

    if (
      selectedBoards.some(
        (board) =>
          !Number.isSafeInteger(board.quantity) ||
          board.quantity < 0 ||
          board.quantity > 10000
      )
    ) {
      return Response.json(
        { success: false, error: "Invalid quantity." },
        { status: 400 }
      );
    }

    const order = selectedBoards.filter(
      (board) => board.quantity > 0
    );

    if (order.length === 0) {
      return Response.json(
        {
          success: false,
          error: "Please select at least one charcuterie offering.",
        },
        { status: 400 }
      );
    }

    const petiteQuantity = quantities.petite ?? 0;

    if (petiteQuantity > 0 && petiteQuantity < 8) {
      return Response.json(
        {
          success: false,
          error: "Petite boxes require a minimum order of 8.",
        },
        { status: 400 }
      );
    }

    // CALCULATE SUBTOTAL ON SERVER
    const subtotal = order.reduce(
      (total, board) =>
        total + board.price * board.quantity,
      0
    );

    const orderRows = order
      .map(
        (board) => `
          <tr>
            <td style="padding:12px;border-bottom:1px solid #D8CEC4;">
              ${board.name}
            </td>
            <td style="padding:12px;border-bottom:1px solid #D8CEC4;">
              ${board.quantity}
            </td>
            <td style="padding:12px;border-bottom:1px solid #D8CEC4;">
              $${board.price.toFixed(2)}
            </td>
            <td style="padding:12px;border-bottom:1px solid #D8CEC4;">
              $${(board.price * board.quantity).toFixed(2)}
            </td>
          </tr>
        `
      )
      .join("");

    const orderTable = `
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#F7F3EE;text-align:left;">
            <th style="padding:12px;">Offering</th>
            <th style="padding:12px;">Qty</th>
            <th style="padding:12px;">Price</th>
            <th style="padding:12px;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${orderRows}
        </tbody>
      </table>

      <h2 style="margin-top:25px;">
        Estimated Subtotal: $${subtotal.toFixed(2)}
      </h2>

      <p style="color:#8A7B70;font-size:13px;">
        Excludes delivery fees and applicable taxes.
      </p>
    `;

    // EMAIL TO BUSINESS OWNER
    const ownerResult = await resend.emails.send({
      from: "admin@briegrazefulnj.com",
      to: "Events@briegrazefulnj.com",
      replyTo: email,
      subject: "New Charcuterie Board Inquiry",
      html: `
        <div style="
          font-family:Arial,sans-serif;
          padding:25px;
          color:#2A2623;
          line-height:1.6;
        ">

          <p style="letter-spacing:4px;color:#8A7B70;">
            BRIE GRAZEFUL
          </p>

          <h1>New Charcuterie Board Inquiry</h1>

          <hr style="border:0;border-top:1px solid #D8CEC4;">

          <h2>Contact Information</h2>

          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>

          <h2>Requested Order</h2>

          ${orderTable}

          <hr style="border:0;border-top:1px solid #D8CEC4;">

          <h2>Delivery Details</h2>

          <p>
            <strong>Requested Date:</strong>
            ${escapeHtml(deliveryDate)}
          </p>

          <p>
            <strong>Requested Time:</strong>
            ${escapeHtml(deliveryTime)}
          </p>

          <p>
            <strong>Delivery Address:</strong><br>
            ${escapeHtml(address)}<br>
            ${escapeHtml(apartment || "")}<br>
            ${escapeHtml(city)},
            ${escapeHtml(state)}
            ${escapeHtml(zip)}
          </p>

          <hr style="border:0;border-top:1px solid #D8CEC4;">

          <h2>Additional Details</h2>

          <p>
            <strong>Occasion:</strong>
            ${escapeHtml(occasion || "Not specified")}
          </p>

          <p>
            <strong>Allergies / Dietary Restrictions:</strong>
          </p>

          <p style="white-space:pre-wrap;">
            ${escapeHtml(allergies || "None provided")}
          </p>

          <p><strong>Special Requests:</strong></p>

          <p style="white-space:pre-wrap;">
            ${escapeHtml(message || "None provided")}
          </p>

        </div>
      `,
    });

    if (ownerResult.error) {
      console.error("OWNER EMAIL ERROR:", ownerResult.error);

      return Response.json(
        {
          success: false,
          error: "Unable to submit your inquiry. Please try again.",
        },
        { status: 500 }
      );
    }

    // CUSTOMER ACKNOWLEDGMENT EMAIL
    // Do not reject an already received inquiry if this email fails.
    try {
      const customerResult = await resend.emails.send({
        from: "Events@briegrazefulnj.com",
        to: email,
        subject: "We Received Your Charcuterie Board Inquiry",
        html: `
          <div style="
            font-family:Arial,sans-serif;
            padding:25px;
            color:#2A2623;
            line-height:1.6;
          ">

            <p style="letter-spacing:4px;color:#8A7B70;">
              BRIE GRAZEFUL
            </p>

            <h1>Thank You for Your Inquiry</h1>

            <p>Hi ${escapeHtml(name)},</p>

            <p>
              Thank you for choosing Brie Grazeful.
              We have received your charcuterie board inquiry
              and look forward to curating something special
              for your occasion.
            </p>

            <h2>Your Requested Order</h2>

            ${orderTable}

            <p>
              <strong>Requested Delivery Date:</strong>
              ${escapeHtml(deliveryDate)}
            </p>

            <p>
              <strong>Requested Delivery Time:</strong>
              ${escapeHtml(deliveryTime)}
            </p>

            <p>
              Please allow 2-3 business days for a response.
              Our team will contact you to confirm availability,
              delivery arrangements, and final pricing.
            </p>

            <p>
              Please note that this acknowledgment does not
              confirm your order or delivery reservation.
            </p>

            <p style="margin-top:40px;">
              Warm regards,<br>
              Brie Grazeful
            </p>

          </div>
        `,
      });

      if (customerResult.error) {
        console.error(
          "CUSTOMER EMAIL ERROR:",
          customerResult.error
        );
      }
    } catch (error) {
      console.error("CUSTOMER EMAIL ERROR:", error);
    }

    return Response.json({ success: true });

  } catch (error) {
    console.error("BOARD INQUIRY ERROR:", error);

    return Response.json(
      {
        success: false,
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
