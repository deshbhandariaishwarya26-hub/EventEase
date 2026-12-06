
import "./globals.css";

export const metadata = {
  title: "EventEase",
  description: "Online Event Management and Ticket Booking System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
