import { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldIcon,
  CarIcon
} from "@/lib/icons";

export default function Insurance() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Vehicle Insurance</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Compare, purchase, and renew insurance policies from leading Bangladeshi providers for your vehicle.
        </p>
      </div>

      <Tabs defaultValue="compare">
        <TabsList className="mb-6">
          <TabsTrigger value="compare">Compare Plans</TabsTrigger>
          <TabsTrigger value="renew">Renew Policy</TabsTrigger>
          <TabsTrigger value="claim">File a Claim</TabsTrigger>
        </TabsList>
        
        <TabsContent value="compare">
          <ComparePlans />
        </TabsContent>
        
        <TabsContent value="renew">
          <RenewPolicy />
        </TabsContent>
        
        <TabsContent value="claim">
          <FileClaim />
        </TabsContent>
      </Tabs>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Insurance Providers</CardTitle>
          <CardDescription>Leading insurance companies we partner with in Bangladesh</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <ProviderLogo name="Sadharan Bima" />
            <ProviderLogo name="Green Delta" />
            <ProviderLogo name="Pragati Insurance" />
            <ProviderLogo name="Reliance Insurance" />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Insurance FAQ</CardTitle>
          <CardDescription>Frequently asked questions about vehicle insurance in Bangladesh</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Is vehicle insurance mandatory in Bangladesh?</AccordionTrigger>
              <AccordionContent>
                Yes, third-party liability insurance is mandatory for all vehicles in Bangladesh according to the Motor Vehicle Ordinance. This provides coverage for damage to third parties in case of an accident.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>What types of vehicle insurance are available?</AccordionTrigger>
              <AccordionContent>
                There are primarily three types of vehicle insurance available in Bangladesh:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Third-Party Liability Insurance (mandatory)</li>
                  <li>Comprehensive Insurance (covers your vehicle as well)</li>
                  <li>Act Liability Insurance (covers legal liabilities)</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>How is the premium calculated?</AccordionTrigger>
              <AccordionContent>
                Insurance premiums are calculated based on several factors including:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Vehicle value and model</li>
                  <li>Vehicle age</li>
                  <li>Type of coverage</li>
                  <li>Your driving history</li>
                  <li>Location (urban areas typically have higher premiums)</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>What documents are needed for a claim?</AccordionTrigger>
              <AccordionContent>
                To file an insurance claim, you typically need:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Filled claim form</li>
                  <li>Copy of insurance policy</li>
                  <li>Copy of registration certificate</li>
                  <li>Copy of driving license</li>
                  <li>Police report (in case of accidents)</li>
                  <li>Repair estimates from authorized service centers</li>
                  <li>Photographs of damage (if applicable)</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

function ComparePlans() {
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleValue, setVehicleValue] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Compare Insurance Plans</CardTitle>
          <CardDescription>Find the best insurance policy for your vehicle</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleType">Vehicle Type</Label>
                <Select value={vehicleType} onValueChange={setVehicleType}>
                  <SelectTrigger id="vehicleType">
                    <SelectValue placeholder="Select vehicle type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedan">Sedan</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="hatchback">Hatchback</SelectItem>
                    <SelectItem value="truck">Truck/Pickup</SelectItem>
                    <SelectItem value="motorcycle">Motorcycle</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="vehicleValue">Vehicle Value (BDT)</Label>
                <Input 
                  id="vehicleValue" 
                  type="text" 
                  placeholder="e.g., 1200000"
                  value={vehicleValue}
                  onChange={(e) => setVehicleValue(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="vehicleYear">Manufacturing Year</Label>
                <Select value={vehicleYear} onValueChange={setVehicleYear}>
                  <SelectTrigger id="vehicleYear">
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 20 }, (_, i) => {
                      const year = new Date().getFullYear() - i;
                      return <SelectItem key={year} value={year.toString()}>{year}</SelectItem>;
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <Button type="submit" className="w-full bg-primary text-white">Compare Insurance Plans</Button>
          </form>
        </CardContent>
      </Card>
      
      {hasSearched && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Available Plans</CardTitle>
            <CardDescription>Comparing insurance plans for your vehicle</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>Insurance plans from top providers in Bangladesh</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Provider</TableHead>
                  <TableHead>Plan Type</TableHead>
                  <TableHead>Coverage</TableHead>
                  <TableHead className="text-right">Annual Premium</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Green Delta Insurance</TableCell>
                  <TableCell>Comprehensive</TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Accident</Badge>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 ml-1">Theft</Badge>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 ml-1">Fire</Badge>
                  </TableCell>
                  <TableCell className="text-right">৳15,000</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">View Details</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Sadharan Bima Corporation</TableCell>
                  <TableCell>Third-Party</TableCell>
                  <TableCell>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Third-Party Damage</Badge>
                  </TableCell>
                  <TableCell className="text-right">৳7,500</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">View Details</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Pragati Insurance Ltd</TableCell>
                  <TableCell>Comprehensive Plus</TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Accident</Badge>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 ml-1">Theft</Badge>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 ml-1">Fire</Badge>
                    <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300 ml-1">Roadside</Badge>
                  </TableCell>
                  <TableCell className="text-right">৳18,200</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">View Details</Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Reliance Insurance Ltd</TableCell>
                  <TableCell>Basic</TableCell>
                  <TableCell>
                    <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Accident</Badge>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 ml-1">Third-Party Damage</Badge>
                  </TableCell>
                  <TableCell className="text-right">৳12,500</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">View Details</Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function RenewPolicy() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Renew Your Insurance Policy</CardTitle>
        <CardDescription>Fast and easy policy renewal for your vehicle</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="policyNumber">Policy Number</Label>
              <Input id="policyNumber" type="text" placeholder="Enter your policy number" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="registrationNumber">Vehicle Registration Number</Label>
              <Input id="registrationNumber" type="text" placeholder="e.g., DHK-GA-11-5021" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="insuranceProvider">Insurance Provider</Label>
            <Select>
              <SelectTrigger id="insuranceProvider">
                <SelectValue placeholder="Select your insurance provider" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="green_delta">Green Delta Insurance</SelectItem>
                <SelectItem value="sadharan_bima">Sadharan Bima Corporation</SelectItem>
                <SelectItem value="pragati">Pragati Insurance Ltd</SelectItem>
                <SelectItem value="reliance">Reliance Insurance Ltd</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button type="submit" className="w-full bg-secondary text-white">Retrieve Policy</Button>
        </form>
        
        <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-6">
          <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Need assistance?</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            If you need help renewing your policy or have any questions, our support team is available to assist you.
          </p>
          <div className="flex space-x-4">
            <Button variant="outline" className="flex-1">Chat with Support</Button>
            <Button variant="outline" className="flex-1">Call: 018XX-XXXXXX</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FileClaim() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">File an Insurance Claim</CardTitle>
        <CardDescription>Start the claims process for your insured vehicle</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="claimPolicyNumber">Policy Number</Label>
              <Input id="claimPolicyNumber" type="text" placeholder="Enter your policy number" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="claimRegistrationNumber">Vehicle Registration Number</Label>
              <Input id="claimRegistrationNumber" type="text" placeholder="e.g., DHK-GA-11-5021" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="claimType">Claim Type</Label>
            <Select>
              <SelectTrigger id="claimType">
                <SelectValue placeholder="Select claim type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="accident">Accident Damage</SelectItem>
                <SelectItem value="theft">Theft</SelectItem>
                <SelectItem value="fire">Fire Damage</SelectItem>
                <SelectItem value="natural">Natural Disaster Damage</SelectItem>
                <SelectItem value="third_party">Third-Party Liability</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="incidentDate">Incident Date</Label>
            <Input id="incidentDate" type="date" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description of Incident</Label>
            <textarea 
              id="description" 
              className="w-full min-h-[100px] rounded-md border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
              placeholder="Provide details about what happened"
            ></textarea>
          </div>
          
          <div className="space-y-2">
            <Label>Upload Documents</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <div className="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" />
                  </svg>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Upload Photos</p>
                </div>
              </div>
              <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <div className="flex flex-col items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Upload Documents</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Upload accident photos, police report, and other supporting documents (PDF, JPG, PNG)
            </p>
          </div>
          
          <Button type="submit" className="w-full">Submit Claim</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function ProviderLogo({ name }: { name: string }) {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex flex-col items-center justify-center">
      <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-2">
        <ShieldIcon className="h-6 w-6 text-primary dark:text-blue-400" />
      </div>
      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 text-center">{name}</p>
    </div>
  );
}
