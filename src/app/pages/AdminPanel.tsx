import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, ShoppingBag, TrendingUp, IndianRupee, Search, MoreVertical } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "../components/ui/sidebar";

export default function AdminPanel() {
  const stats = [
    {
      title: "Total Users",
      value: "2,543",
      icon: <Users className="h-5 w-5" />,
      change: "+12% from last month",
    },
    {
      title: "Total Orders",
      value: "1,248",
      icon: <ShoppingBag className="h-5 w-5" />,
      change: "+8% from last month",
    },
    {
      title: "Total Revenue",
      value: "₹3,45,678",
      icon: <IndianRupee className="h-5 w-5" />,
      change: "+23% from last month",
    },
    {
      title: "Active Farmers",
      value: "156",
      icon: <TrendingUp className="h-5 w-5" />,
      change: "+5 this week",
    },
  ];

  const salesData = [
    { category: "Vegetables", value: 45000 },
    { category: "Fruits", value: 32000 },
    { category: "Dairy", value: 18000 },
    { category: "Grains", value: 25000 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 45000 },
    { month: "Feb", revenue: 52000 },
    { month: "Mar", revenue: 48000 },
    { month: "Apr", revenue: 61000 },
    { month: "May", revenue: 55000 },
    { month: "Jun", revenue: 67000 },
  ];

  const COLORS = ["#2E7D32", "#A5D6A7", "#FF9800", "#66BB6A"];

  const users = [
    { id: 1, name: "Priya Sharma", email: "priya@email.com", type: "Customer", status: "Active" },
    { id: 2, name: "Green Valley Farm", email: "greenvalley@email.com", type: "Farmer", status: "Active" },
    { id: 3, name: "Rahul Mehta", email: "rahul@email.com", type: "Customer", status: "Active" },
    { id: 4, name: "Sunny Acres", email: "sunny@email.com", type: "Farmer", status: "Pending" },
  ];

  const products = [
    { id: 1, name: "Fresh Tomatoes", farmer: "Green Valley Farm", price: 40, status: "Approved" },
    { id: 2, name: "Carrots Bundle", farmer: "Sunny Acres", price: 35, status: "Pending" },
    { id: 3, name: "Red Apples", farmer: "Mountain Orchards", price: 120, status: "Approved" },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-muted/30">
        {/* Admin Sidebar */}
        <Sidebar className="hidden lg:block">
          <SidebarContent>
            <div className="p-6">
              <h2 className="font-semibold text-lg mb-1">Admin Panel</h2>
              <p className="text-sm text-muted-foreground">FarmMarket</p>
            </div>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <TrendingUp className="h-4 w-4" />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Users className="h-4 w-4" />
                  Users
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ShoppingBag className="h-4 w-4" />
                  Products
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl md:text-3xl font-semibold mb-6">Admin Dashboard</h1>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </CardTitle>
                      <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        {stat.icon}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold mb-1">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.change}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Analytics Charts */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Revenue Trends</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="var(--primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Sales by Category</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={salesData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {salesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="users">
              <TabsList>
                <TabsTrigger value="users">User Management</TabsTrigger>
                <TabsTrigger value="products">Product Moderation</TabsTrigger>
              </TabsList>

              <TabsContent value="users" className="mt-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search users..." className="pl-10" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="border-b">
                          <tr>
                            <th className="text-left p-4">Name</th>
                            <th className="text-left p-4">Email</th>
                            <th className="text-left p-4">Type</th>
                            <th className="text-left p-4">Status</th>
                            <th className="text-right p-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map((user) => (
                            <tr key={user.id} className="border-b">
                              <td className="p-4 font-medium">{user.name}</td>
                              <td className="p-4 text-muted-foreground">{user.email}</td>
                              <td className="p-4">
                                <Badge variant="outline">{user.type}</Badge>
                              </td>
                              <td className="p-4">
                                <Badge
                                  className={
                                    user.status === "Active"
                                      ? "bg-primary/10 text-primary"
                                      : "bg-accent/10 text-accent"
                                  }
                                >
                                  {user.status}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <div className="flex justify-end">
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="products" className="mt-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search products..." className="pl-10" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="border-b">
                          <tr>
                            <th className="text-left p-4">Product</th>
                            <th className="text-left p-4">Farmer</th>
                            <th className="text-left p-4">Price</th>
                            <th className="text-left p-4">Status</th>
                            <th className="text-right p-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((product) => (
                            <tr key={product.id} className="border-b">
                              <td className="p-4 font-medium">{product.name}</td>
                              <td className="p-4 text-muted-foreground">{product.farmer}</td>
                              <td className="p-4">₹{product.price}/kg</td>
                              <td className="p-4">
                                <Badge
                                  className={
                                    product.status === "Approved"
                                      ? "bg-primary/10 text-primary"
                                      : "bg-accent/10 text-accent"
                                  }
                                >
                                  {product.status}
                                </Badge>
                              </td>
                              <td className="p-4">
                                <div className="flex justify-end gap-2">
                                  {product.status === "Pending" && (
                                    <>
                                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                                        Approve
                                      </Button>
                                      <Button size="sm" variant="outline">
                                        Reject
                                      </Button>
                                    </>
                                  )}
                                  {product.status === "Approved" && (
                                    <Button variant="ghost" size="icon">
                                      <MoreVertical className="h-4 w-4" />
                                    </Button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
