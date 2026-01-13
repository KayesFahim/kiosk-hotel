import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function CheckOutPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <Link href="/kiosk">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <CardTitle className="text-3xl">Check Out</CardTitle>
          <CardDescription>
            Enter your room number to check out
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="room" className="block text-sm font-medium mb-2">
              Room Number
            </label>
            <input
              id="room"
              type="text"
              placeholder="Enter your room number"
              className="w-full px-4 py-3 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label htmlFor="lastname" className="block text-sm font-medium mb-2">
              Last Name
            </label>
            <input
              id="lastname"
              type="text"
              placeholder="Enter your last name"
              className="w-full px-4 py-3 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button size="lg" className="w-full mt-6" variant="secondary">
            Continue Check-Out
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
