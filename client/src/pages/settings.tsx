import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/contexts/vehicle-context";
import { UserIcon, SettingsIcon, NotificationIcon } from "@/lib/icons";

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    trafficFineAlerts: true,
    serviceReminders: true,
    marketplaceUpdates: false
  });

  const [profile, setProfile] = useState({
    fullName: "John Doe",
    email: "john@example.com",
    phone: "+880-1712-345678",
    address: "Gulshan, Dhaka",
    language: "english"
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    contactVisible: false,
    historyVisible: true
  });

  const handleProfileUpdate = () => {
    // Handle profile update logic here
    console.log("Profile updated:", profile);
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const handlePrivacyChange = (key: string, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Manage your account settings, preferences, and privacy options.
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserIcon className="h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={profile.fullName}
                  onChange={(e) => setProfile(prev => ({ ...prev, fullName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select 
                  value={profile.language} 
                  onValueChange={(value) => setProfile(prev => ({ ...prev, language: value }))}
                >
                  <SelectTrigger id="language">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="bengali">বাংলা (Bengali)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={profile.address}
                onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
              />
            </div>
            <Button onClick={handleProfileUpdate} className="bg-primary text-white dark:bg-blue-600">
              Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* App Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              App Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Dark Mode</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Switch between light and dark appearance
                </p>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={toggleTheme}
              />
            </div>
            
            <Separator />
            
            <div className="space-y-2">
              <Label>Default Dashboard View</Label>
              <Select defaultValue="overview">
                <SelectTrigger>
                  <SelectValue placeholder="Select default view" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Overview</SelectItem>
                  <SelectItem value="vehicles">My Vehicles</SelectItem>
                  <SelectItem value="fines">Traffic Fines</SelectItem>
                  <SelectItem value="marketplace">Marketplace</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <NotificationIcon className="h-5 w-5" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Email Notifications</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Receive updates via email
                  </p>
                </div>
                <Switch
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">SMS Notifications</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Receive alerts via SMS
                  </p>
                </div>
                <Switch
                  checked={notifications.smsNotifications}
                  onCheckedChange={(checked) => handleNotificationChange('smsNotifications', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Push Notifications</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Receive browser notifications
                  </p>
                </div>
                <Switch
                  checked={notifications.pushNotifications}
                  onCheckedChange={(checked) => handleNotificationChange('pushNotifications', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Traffic Fine Alerts</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Get notified about new fines and due dates
                  </p>
                </div>
                <Switch
                  checked={notifications.trafficFineAlerts}
                  onCheckedChange={(checked) => handleNotificationChange('trafficFineAlerts', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Service Reminders</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Reminders for vehicle maintenance
                  </p>
                </div>
                <Switch
                  checked={notifications.serviceReminders}
                  onCheckedChange={(checked) => handleNotificationChange('serviceReminders', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Marketplace Updates</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Updates on your listings and saved searches
                  </p>
                </div>
                <Switch
                  checked={notifications.marketplaceUpdates}
                  onCheckedChange={(checked) => handleNotificationChange('marketplaceUpdates', checked)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Privacy & Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Profile Visibility</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Allow others to see your profile in marketplace
                </p>
              </div>
              <Switch
                checked={privacy.profileVisible}
                onCheckedChange={(checked) => handlePrivacyChange('profileVisible', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Contact Information</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Show contact details in listings
                </p>
              </div>
              <Switch
                checked={privacy.contactVisible}
                onCheckedChange={(checked) => handlePrivacyChange('contactVisible', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base font-medium">Service History</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Share service history with potential buyers
                </p>
              </div>
              <Switch
                checked={privacy.historyVisible}
                onCheckedChange={(checked) => handlePrivacyChange('historyVisible', checked)}
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <h4 className="font-medium">Account Security</h4>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">Change Password</Button>
                <Button variant="outline" size="sm">Enable 2FA</Button>
                <Button variant="outline" size="sm">Download Data</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Information */}
        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">App Version:</span>
                <Badge variant="secondary">v1.0.0</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Last Login:</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Account Type:</span>
                <Badge>Standard</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Data Usage:</span>
                <span>2.3 MB</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}