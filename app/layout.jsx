import "./globals.css";
import DashboardLayout from "../Component/dashboardLayout";



export default function RootLayout({ children }) {
  return (
      <html lang="en">
      <body>
      <DashboardLayout>
        {children}
      </DashboardLayout>
      </body>
      </html>
  );
}