import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, UserCog } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-4xl font-bold">Kiosk Hotel</CardTitle>
          <CardDescription className="text-lg">
            Automated Hotel Management System
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <Link href="/kiosk" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <Building2 className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle>Guest Kiosk</CardTitle>
                <CardDescription>Self check-in and check-out</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" className="w-full" variant="default">
                  Access Kiosk
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin" className="block">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <UserCog className="w-12 h-12 mx-auto mb-4 text-primary" />
                <CardTitle>Admin Dashboard</CardTitle>
                <CardDescription>Hotel management portal</CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" className="w-full" variant="secondary">
                  Admin Login
                </Button>
              </CardContent>
            </Card>
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
