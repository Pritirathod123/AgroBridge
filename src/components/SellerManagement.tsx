import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, UserPlus } from "lucide-react";

interface Seller {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: "active" | "inactive";
  totalProducts: number;
}

const SellerManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sellers] = useState<Seller[]>([
    {
      id: "1",
      name: "Green Farm Co.",
      email: "contact@greenfarm.com",
      phone: "+1234567893",
      location: "Iowa",
      status: "active",
      totalProducts: 45,
    },
    {
      id: "2",
      name: "Fresh Harvest",
      email: "info@freshharvest.com",
      phone: "+1234567894",
      location: "Kansas",
      status: "active",
      totalProducts: 32,
    },
    {
      id: "3",
      name: "Organic Produce Ltd",
      email: "sales@organicproduce.com",
      phone: "+1234567895",
      location: "Nebraska",
      status: "inactive",
      totalProducts: 12,
    },
  ]);

  const filteredSellers = sellers.filter((seller) =>
    seller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    seller.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-foreground">Seller Management</h2>
        <Button className="gap-2">
          <UserPlus className="h-4 w-4" />
          Add New Seller
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Sellers</CardTitle>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search sellers..."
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
                <TableHead>Total Products</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSellers.map((seller) => (
                <TableRow key={seller.id}>
                  <TableCell className="font-medium">{seller.name}</TableCell>
                  <TableCell>{seller.email}</TableCell>
                  <TableCell>{seller.phone}</TableCell>
                  <TableCell>{seller.location}</TableCell>
                  <TableCell>
                    <Badge variant={seller.status === "active" ? "default" : "secondary"}>
                      {seller.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{seller.totalProducts}</TableCell>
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

export default SellerManagement;
