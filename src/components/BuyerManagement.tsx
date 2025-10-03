import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus } from "lucide-react";

interface Buyer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: "active" | "inactive";
  totalOrders: number;
}

const BuyerManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [buyers] = useState<Buyer[]>([
    {
      id: "1",
      name: "John Smith",
      email: "john@example.com",
      phone: "+1234567890",
      location: "New York",
      status: "active",
      totalOrders: 25,
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "+1234567891",
      location: "California",
      status: "active",
      totalOrders: 18,
    },
    {
      id: "3",
      name: "Mike Brown",
      email: "mike@example.com",
      phone: "+1234567892",
      location: "Texas",
      status: "inactive",
      totalOrders: 5,
    },
  ]);

  const filteredBuyers = buyers.filter((buyer) =>
    buyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    buyer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-foreground">Buyer Management</h2>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" />
          Add New Buyer
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Buyers</CardTitle>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search buyers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Orders</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBuyers.map((buyer) => (
                <TableRow key={buyer.id}>
                  <TableCell className="font-medium">{buyer.name}</TableCell>
                  <TableCell>{buyer.email}</TableCell>
                  <TableCell>{buyer.phone}</TableCell>
                  <TableCell>{buyer.location}</TableCell>
                  <TableCell>
                    <Badge variant={buyer.status === "active" ? "default" : "secondary"}>
                      {buyer.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{buyer.totalOrders}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default BuyerManagement;
