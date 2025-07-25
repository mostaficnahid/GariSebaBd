import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CarIcon, ShieldIcon, MoneyIcon, ShoppingIcon, ClockIcon, FuelIcon, CheckBadgeIcon, PhoneIcon, EmailIcon, InfoIcon } from "@/lib/icons";
import marketplaceImage from "@assets/Screenshot 2025-07-04 at 7.04.04 PM_1751634247392.png";
import marketplaceGrid from "@assets/Screenshot 2025-07-04 at 7.08.51 PM_1751634535864.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="h-8 w-8 bg-primary dark:bg-blue-700 rounded-full flex items-center justify-center">
                <CarIcon className="h-5 w-5 text-white" />
              </span>
              <h1 className="text-xl font-bold text-primary dark:text-blue-400">GariSeba</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-green-600/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-green-400/20 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <div className="animate-bounce mb-6">
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 px-6 py-2 text-sm font-semibold shadow-lg">
                🏛️ Official BRTA Partner
              </Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
                Complete Vehicle
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">Management</span>
              <br />
              <span className="text-primary dark:text-blue-400">for Bangladesh</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Access BRTA vehicle information, manage traffic fines, compare insurance quotes, 
              and buy or sell vehicles - all in one comprehensive platform designed for Bangladesh.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/register">
                <Button size="lg" className="px-10 py-4 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-2xl transform hover:scale-105 transition-all duration-300">
                  🚀 Start Free Today
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="px-10 py-4 text-lg border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white shadow-lg transform hover:scale-105 transition-all duration-300">
                🎥 Watch Demo
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">50K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Happy Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">1M+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Searches</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">25K+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Fines Paid</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">500+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Cars Sold</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Information Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-800 dark:via-blue-900/10 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <InfoIcon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 h-6 w-6 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckBadgeIcon className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                    BRTA Vehicle
                    <span className="block text-blue-600">Information</span>
                  </h2>
                </div>
              </div>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Access complete vehicle registration details instantly with our direct BRTA integration. 
                Verify ownership, check registration status, and access all legal documentation.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-green-100 dark:border-green-900/20">
                  <div className="h-8 w-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckBadgeIcon className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">Complete Registration Details</h3>
                    <p className="text-gray-600 dark:text-gray-300">Owner name, address, registration date, and vehicle specifications</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-blue-100 dark:border-blue-900/20">
                  <div className="h-8 w-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckBadgeIcon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">Tax & Fitness Status</h3>
                    <p className="text-gray-600 dark:text-gray-300">Real-time status of road tax payments and fitness certificates</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-purple-100 dark:border-purple-900/20">
                  <div className="h-8 w-8 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckBadgeIcon className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">Ownership History</h3>
                    <p className="text-gray-600 dark:text-gray-300">Complete ownership transfer history and legal documentation</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl blur-xl"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-blue-100 dark:border-blue-900/20">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">🔍 Vehicle Search</h3>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">Live Demo</Badge>
                </div>
                
                <div className="space-y-6">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Enter Registration Number (e.g., ঢাকা-গ-১২৩৪৫৬)"
                      className="w-full p-4 pr-12 border-2 border-blue-200 dark:border-blue-800 rounded-xl bg-blue-50 dark:bg-blue-900/10 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
                    />
                    <InfoIcon className="absolute right-4 top-4 h-6 w-6 text-blue-400" />
                  </div>
                  
                  <Button className="w-full py-4 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg transform hover:scale-105 transition-all duration-300">
                    🚀 Search Vehicle Information
                  </Button>
                  
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-xl border-l-4 border-blue-500">
                    <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                      ✨ Try searching with any Bangladesh vehicle registration number to see instant results
                    </p>
                  </div>
                  
                  <div className="mt-6 flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-xl blur-sm"></div>
                      <img 
                        src={marketplaceImage} 
                        alt="Sample vehicle information card" 
                        className="relative max-w-xs rounded-xl shadow-xl border border-white/20"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traffic Fines Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-red-50 dark:bg-red-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
              <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Traffic Fine Status</h3>
              <div className="space-y-6">
                <div className="bg-red-100 dark:bg-red-900/20 rounded-lg p-4 border-l-4 border-red-500">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-red-800 dark:text-red-200">Fine #TF-2024-001</span>
                    <Badge className="bg-red-600 text-white">Unpaid</Badge>
                  </div>
                  <p className="text-red-700 dark:text-red-300 mt-2">Speed Limit Violation - Dhanmondi</p>
                  <p className="text-red-900 dark:text-red-100 font-bold text-lg">৳2,500</p>
                  <Button size="sm" className="mt-3 bg-red-600 hover:bg-red-700">Pay Now</Button>
                </div>
                <div className="bg-green-100 dark:bg-green-900/20 rounded-lg p-4 border-l-4 border-green-500">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-green-800 dark:text-green-200">Fine #TF-2024-002</span>
                    <Badge className="bg-green-600 text-white">Paid</Badge>
                  </div>
                  <p className="text-green-700 dark:text-green-300 mt-2">Parking Violation - Gulshan</p>
                  <p className="text-green-900 dark:text-green-100 font-bold text-lg">৳500</p>
                  <p className="text-sm text-green-600 mt-1">Paid on: Dec 15, 2024</p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center mb-6">
                <div className="h-16 w-16 bg-red-100 dark:bg-red-900 rounded-xl flex items-center justify-center mr-4">
                  <ShieldIcon className="h-8 w-8 text-red-600 dark:text-red-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                  Traffic Fine Management
                </h2>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Check and pay traffic fines online with complete violation details. 
                Track payment history and receive notifications for new fines.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Real-time Fine Checking</h3>
                    <p className="text-gray-600 dark:text-gray-300">Instant access to all outstanding and paid fines by registration or license number</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Secure Online Payment</h3>
                    <p className="text-gray-600 dark:text-gray-300">Pay fines securely with bKash, Nagad, or bank cards</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Payment History & Receipts</h3>
                    <p className="text-gray-600 dark:text-gray-300">Download official payment receipts and track complete payment history</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="h-16 w-16 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center mr-4">
                <ShieldIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Vehicle Insurance Comparison
              </h2>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Compare quotes from leading insurance providers in Bangladesh. Find the best coverage 
              and rates for your vehicle with instant online quotes.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader className="text-center">
                <h3 className="text-xl font-bold">Basic Coverage</h3>
                <div className="text-3xl font-bold text-green-600">৳8,500</div>
                <p className="text-gray-600 dark:text-gray-300">per year</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Third Party Coverage
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Legal Liability Protection
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    24/7 Emergency Support
                  </li>
                </ul>
                <Button className="w-full mt-6">Get Quote</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-500 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-green-600">Most Popular</Badge>
              </div>
              <CardHeader className="text-center">
                <h3 className="text-xl font-bold">Comprehensive</h3>
                <div className="text-3xl font-bold text-green-600">৳15,500</div>
                <p className="text-gray-600 dark:text-gray-300">per year</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Full Coverage Protection
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Theft & Fire Protection
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Natural Disaster Coverage
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Personal Accident Cover
                  </li>
                </ul>
                <Button className="w-full mt-6">Get Quote</Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-500 transition-colors">
              <CardHeader className="text-center">
                <h3 className="text-xl font-bold">Premium</h3>
                <div className="text-3xl font-bold text-green-600">৳25,500</div>
                <p className="text-gray-600 dark:text-gray-300">per year</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Zero Depreciation
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Engine Protection
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Roadside Assistance
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-5 w-5 text-green-500 mr-2" />
                    Return to Invoice
                  </li>
                </ul>
                <Button className="w-full mt-6">Get Quote</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Marketplace Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-pink-50/30 to-purple-50 dark:from-purple-900/10 dark:via-pink-900/5 dark:to-purple-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              <div className="relative">
                <div className="h-20 w-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                  <ShoppingIcon className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-white text-xs font-bold">🔥</span>
                </div>
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Buy & Sell
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">Marketplace</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Bangladesh's most trusted platform for buying and selling vehicles. 
              Browse verified listings or sell your car with comprehensive tools.
            </p>
          </div>
          
          <div className="mb-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 via-pink-400/10 to-purple-400/10 rounded-3xl blur-xl"></div>
            <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-purple-100 dark:border-purple-900/20">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">🚗 Live Marketplace</h3>
                <div className="flex space-x-2">
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">✅ Verified</Badge>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">🔥 Popular</Badge>
                </div>
              </div>
              <img 
                src={marketplaceGrid} 
                alt="Vehicle marketplace listings showing Toyota Corolla 2020, Honda Civic 2019, and Suzuki Wagon R 2021" 
                className="w-full rounded-2xl shadow-lg border border-purple-100 dark:border-purple-900/20"
              />
              <div className="mt-6 text-center">
                <p className="text-gray-600 dark:text-gray-300 mb-4">✨ Real listings from verified sellers across Bangladesh</p>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-3 shadow-lg transform hover:scale-105 transition-all duration-300">
                  🛒 Browse All Vehicles
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">For Buyers</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Verified Listings</h4>
                    <p className="text-gray-600 dark:text-gray-300">All vehicles verified with BRTA registration details</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Advanced Search</h4>
                    <p className="text-gray-600 dark:text-gray-300">Filter by brand, model, year, price, and location</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Direct Communication</h4>
                    <p className="text-gray-600 dark:text-gray-300">Contact sellers directly through secure messaging</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">For Sellers</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Professional Listings</h4>
                    <p className="text-gray-600 dark:text-gray-300">Create attractive listings with multiple photos and detailed specifications</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Market Price Analysis</h4>
                    <p className="text-gray-600 dark:text-gray-300">Get suggested pricing based on market data and vehicle condition</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Buyer Management</h4>
                    <p className="text-gray-600 dark:text-gray-300">Track inquiries and manage potential buyers efficiently</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service History Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="h-16 w-16 bg-orange-100 dark:bg-orange-900 rounded-xl flex items-center justify-center mr-4">
                  <ClockIcon className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                  Service History Management
                </h2>
              </div>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Keep track of all vehicle maintenance and service records in one place. 
                Get timely reminders and maintain your vehicle's resale value.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Digital Service Records</h3>
                    <p className="text-gray-600 dark:text-gray-300">Store all service receipts, warranties, and maintenance records digitally</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Smart Reminders</h3>
                    <p className="text-gray-600 dark:text-gray-300">Get notifications for upcoming services based on time and mileage</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Cost Analysis</h3>
                    <p className="text-gray-600 dark:text-gray-300">Track maintenance costs and identify patterns to optimize expenses</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl p-8">
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Engine Oil Change</span>
                    <span className="text-sm text-gray-500">2024-12-15</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Next service due: 2025-03-15</p>
                  <span className="text-orange-600 font-bold">৳2,500</span>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Brake Pad Replacement</span>
                    <span className="text-sm text-gray-500">2024-11-20</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Warranty: 6 months</p>
                  <span className="text-orange-600 font-bold">৳8,500</span>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">AC Service</span>
                    <span className="text-sm text-gray-500">2024-10-05</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Annual maintenance</p>
                  <span className="text-orange-600 font-bold">৳3,200</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fuel Prices Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-yellow-50 dark:bg-yellow-900/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="h-16 w-16 bg-yellow-100 dark:bg-yellow-900 rounded-xl flex items-center justify-center mr-4">
                <FuelIcon className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Live Fuel Prices
              </h2>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Stay updated with real-time fuel prices across Bangladesh. 
              Find the best prices near you and track price trends.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FuelIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle>Octane</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">৳135.00</div>
                <p className="text-sm text-gray-600 dark:text-gray-300">per liter</p>
                <p className="text-xs text-green-600 mt-2">↓ ৳2.00 from yesterday</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FuelIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle>Petrol</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">৳130.00</div>
                <p className="text-sm text-gray-600 dark:text-gray-300">per liter</p>
                <p className="text-xs text-red-600 mt-2">↑ ৳1.50 from yesterday</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FuelIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle>Diesel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">৳114.00</div>
                <p className="text-sm text-gray-600 dark:text-gray-300">per liter</p>
                <p className="text-xs text-gray-600 mt-2">No change</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FuelIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle>CNG</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-600">৳65.00</div>
                <p className="text-sm text-gray-600 dark:text-gray-300">per cubic meter</p>
                <p className="text-xs text-green-600 mt-2">↓ ৳3.00 from yesterday</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Price Tracking Features</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Real-time Updates</h4>
                    <p className="text-gray-600 dark:text-gray-300">Live price updates from fuel stations across Bangladesh</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Price Alerts</h4>
                    <p className="text-gray-600 dark:text-gray-300">Get notified when prices drop in your area</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckBadgeIcon className="h-6 w-6 text-green-500 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Location-based Search</h4>
                    <p className="text-gray-600 dark:text-gray-300">Find the cheapest fuel stations near your location</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Find Nearby Stations</h3>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter your location"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                />
                <select className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
                  <option>Select fuel type</option>
                  <option>Octane</option>
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>CNG</option>
                </select>
                <Button className="w-full">Find Stations</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              All Features in One Platform
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Everything you need for complete vehicle management in Bangladesh
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* BRTA Vehicle Info */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                  <InfoIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-xl">BRTA Vehicle Lookup</CardTitle>
                <CardDescription>
                  Access complete vehicle registration details, owner information, and legal documentation instantly
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Registration verification
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Owner details and history
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Tax and fitness status
                  </li>
                </ul>
                <Button className="w-full mt-4" variant="outline">Learn More</Button>
              </CardContent>
            </Card>

            {/* Traffic Fines */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
                  <ShieldIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <CardTitle className="text-xl">Traffic Fine Management</CardTitle>
                <CardDescription>
                  Check and pay traffic fines online with detailed violation information and payment history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Real-time fine checking
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Secure online payment
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Payment history tracking
                  </li>
                </ul>
                <Button className="w-full mt-4" variant="outline">Learn More</Button>
              </CardContent>
            </Card>

            {/* Insurance Quotes */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                  <ShieldIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-xl">Insurance Comparison</CardTitle>
                <CardDescription>
                  Compare quotes from leading insurance providers and find the best coverage for your vehicle
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Multiple provider quotes
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Coverage comparison
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Instant policy purchase
                  </li>
                </ul>
                <Button className="w-full mt-4" variant="outline">Learn More</Button>
              </CardContent>
            </Card>

            {/* Marketplace */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-xl">Buy & Sell Marketplace</CardTitle>
                <CardDescription>
                  Browse verified vehicle listings or sell your car with comprehensive seller tools
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Verified listings
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Advanced search filters
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Secure communication
                  </li>
                </ul>
                <Button className="w-full mt-4" variant="outline">Learn More</Button>
              </CardContent>
            </Card>

            {/* Service History */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
                  <ClockIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle className="text-xl">Service History</CardTitle>
                <CardDescription>
                  Track maintenance records, service schedules, and receive timely reminders for your vehicle
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Digital service records
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Maintenance reminders
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Cost tracking
                  </li>
                </ul>
                <Button className="w-full mt-4" variant="outline">Learn More</Button>
              </CardContent>
            </Card>

            {/* Fuel Prices */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="h-12 w-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center mb-4">
                  <FuelIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <CardTitle className="text-xl">Live Fuel Prices</CardTitle>
                <CardDescription>
                  Get real-time fuel prices across Bangladesh with location-based recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Real-time price updates
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Location-based search
                  </li>
                  <li className="flex items-center">
                    <CheckBadgeIcon className="h-4 w-4 text-green-500 mr-2" />
                    Price alerts
                  </li>
                </ul>
                <Button className="w-full mt-4" variant="outline">Learn More</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/80 via-purple-600/80 to-green-600/80"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🏆 Trusted by Bangladesh
            </h2>
            <p className="text-xl text-blue-100">Join thousands of satisfied vehicle owners</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">50K+</div>
                <div className="text-blue-100 text-lg font-medium">🙋‍♂️ Registered Users</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">1M+</div>
                <div className="text-purple-100 text-lg font-medium">🔍 Vehicle Searches</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">25K+</div>
                <div className="text-green-100 text-lg font-medium">💳 Fines Paid</div>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">500+</div>
                <div className="text-orange-100 text-lg font-medium">🚗 Cars Sold</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 via-purple-400/5 to-green-400/5"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-12 md:p-16 border border-blue-100 dark:border-blue-900/20">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mb-6">
                <span className="text-3xl">🚀</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Ready to Get
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Started?
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                Join thousands of vehicle owners in Bangladesh who trust GariSeba for their vehicle management needs.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <Link href="/register">
                <Button size="lg" className="px-12 py-4 text-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-2xl transform hover:scale-105 transition-all duration-300">
                  🎯 Create Free Account
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="px-12 py-4 text-xl border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white shadow-lg transform hover:scale-105 transition-all duration-300">
                  👋 Sign In
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center justify-center space-x-8 text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <CheckBadgeIcon className="h-5 w-5 text-green-500" />
                <span>100% Free</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckBadgeIcon className="h-5 w-5 text-green-500" />
                <span>No Credit Card</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckBadgeIcon className="h-5 w-5 text-green-500" />
                <span>Instant Access</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
                  <CarIcon className="h-5 w-5 text-white" />
                </span>
                <h3 className="text-xl font-bold">GariSeba</h3>
              </div>
              <p className="text-gray-400">
                Your complete vehicle management solution for Bangladesh.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Vehicle Information</li>
                <li>Traffic Fines</li>
                <li>Insurance Quotes</li>
                <li>Marketplace</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center">
                  <PhoneIcon className="h-4 w-4 mr-2" />
                  +880-1XXX-XXXXXX
                </div>
                <div className="flex items-center">
                  <EmailIcon className="h-4 w-4 mr-2" />
                  support@gariseba.com
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 GariSeba. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}