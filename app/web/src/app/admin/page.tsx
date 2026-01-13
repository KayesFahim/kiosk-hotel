import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Users, DoorOpen, CreditCard, Globe, Settings, ArrowLeft } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Rooms", value: "125", icon: DoorOpen, color: "text-blue-600" },
    { title: "Occupied", value: "98", icon: Building2, color: "text-green-600" },
    { title: "Check-ins Today", value: "24", icon: Users, color: "text-purple-600" },
    { title: "Revenue Today", value: "$12,450", icon: CreditCard, color: "text-yellow-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Hotel Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Globe className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reservations</CardTitle>
              <CardDescription>Latest bookings from all channels</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">No recent reservations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>OTA Connections</CardTitle>
              <CardDescription>Multi-channel integration status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Booking.com</span>
                  <span className="text-xs text-green-600 font-medium">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Agoda</span>
                  <span className="text-xs text-gray-400 font-medium">Not configured</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Expedia</span>
                  <span className="text-xs text-gray-400 font-medium">Not configured</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Airbnb</span>
                  <span className="text-xs text-gray-400 font-medium">Not configured</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Trip.com</span>
                  <span className="text-xs text-gray-400 font-medium">Not configured</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
