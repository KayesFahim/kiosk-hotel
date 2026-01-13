import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-4xl font-bold">Welcome to Our Hotel</CardTitle>
          <CardDescription className="text-lg">
            Please select an option to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          <Link href="/check-in" className="block">
            <Button
              size="lg"
              className="w-full h-32 text-2xl font-semibold"
              variant="default"
            >
              Check In
            </Button>
          </Link>
          <Link href="/check-out" className="block">
            <Button
              size="lg"
              className="w-full h-32 text-2xl font-semibold"
              variant="secondary"
            >
              Check Out
            </Button>
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
