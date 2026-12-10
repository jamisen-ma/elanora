// Sends a sample order confirmation to an address, to check how it looks in a real inbox.
// Needs GMAIL_USER and GMAIL_APP_PASSWORD in .env.local.
//   npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-test-order-email.ts you@example.com
import { orderConfirmationEmail } from "@/lib/orderEmail";
import { isMailConfigured, sendMail } from "@/lib/mail";

const to = process.argv[2];
if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
  console.error("Usage: send-test-order-email.ts <email address>");
  process.exit(1);
}
if (!isMailConfigured()) {
  console.error("GMAIL_USER and GMAIL_APP_PASSWORD are not set in .env.local, so no email can be sent.");
  process.exit(1);
}

const mail = orderConfirmationEmail(
  {
    sessionId: "cs_test_SAMPLE0000000000000000000000000007K2Q9M1A",
    ts: new Date(),
    livemode: false,
    currency: "usd",
    amountTotal: 148400,
    amountSubtotal: 159000,
    amountShipping: 0,
    amountDiscount: 15900,
    amountTax: 5300,
    paymentIntent: null,
    country: "US", region: "CA", city: "San Francisco",
    source: null, utmCampaign: null, utmMedium: null, visitorId: null,
    items: [
      { lineId: null, slug: null, name: 'Angel Wing Necklace — 14K Yellow Gold / 0.5ct / 18"', quantity: 1, unitAmount: 129000, amountTotal: 116100 },
      { lineId: null, slug: null, name: "Pear Solitaire Studs — 14K White Gold / 0.25ct", quantity: 2, unitAmount: 15000, amountTotal: 27000 },
    ],
  },
  {
    email: to,
    name: "Avery Chen",
    shipping: { name: "Avery Chen", line1: "123 Market St", line2: "Apt 4", city: "San Francisco", state: "CA", postalCode: "94103", country: "US" },
  },
);

sendMail({ to, ...mail }).then(() => console.log(`Sent "${mail.subject}" to ${to}`));
