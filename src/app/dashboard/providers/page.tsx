
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileDown, PlusCircle, MoreVertical, Filter, Phone, MapPin } from "lucide-react";

// Mock data for healthcare providers
const providers = [
  { id: 'PROV001', name: 'City General Hospital', type: 'Hospital', location: 'Metropolis', contact: '555-0101', status: 'Active' as const },
  { id: 'PROV002', name: 'Suburb Clinic', type: 'Clinic', location: 'Suburbia', contact: '555-0102', status: 'Active' as const },
  { id: 'PROV003', name: 'Downtown Medical Center', type: 'Hospital', location: 'Metropolis', contact: '555-0103', status: 'Inactive' as const },
  { id: 'PROV004', name: 'Wellness Diagnostics Lab', type: 'Lab', location: 'Suburbia', contact: '555-0104', status: 'Active' as const },
  { id: 'PROV005', name: 'Riverside Pharmacy', type: 'Pharmacy', location: 'Metropolis', contact: '555-0105', status: 'Active' as const },
];

const getStatusBadgeVariant = (status: 'Active' | 'Inactive') => {
  return status === 'Active' ? 'default' : 'secondary';
};

export default function ProvidersPage() {
  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Healthcare Providers</CardTitle>
          <CardDescription>
            Manage your network of hospitals, clinics, and other healthcare providers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search providers..."
                className="pl-8 w-full"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter by Type
              </Button>
              <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Provider
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Provider ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {providers.length > 0 ? (
                  providers.map((provider) => (
                    <TableRow key={provider.id}>
                      <TableCell className="font-medium">{provider.id}</TableCell>
                      <TableCell>{provider.name}</TableCell>
                      <TableCell>{provider.type}</TableCell>
                      <TableCell className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> {provider.location}</TableCell>
                      <TableCell className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {provider.contact}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(provider.status)}>{provider.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Provider Actions</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                      No providers found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          {/* Placeholder for pagination controls */}
        </CardContent>
      </Card>
    </div>
  );
}
