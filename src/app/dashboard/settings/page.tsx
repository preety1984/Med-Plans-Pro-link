
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import { ShieldCheck, Copy } from 'lucide-react';

export default function SettingsPage() {
  const [ipAddress, setIpAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFetchIp = async () => {
    setIsLoading(true);
    setIpAddress(null);
    try {
      const response = await fetch('/api/ip');
      const data = await response.json();
      if (response.ok) {
        setIpAddress(data.ip);
      } else {
        throw new Error(data.error || 'Failed to fetch IP address.');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        title: 'Error',
        description: `Could not fetch IP address: ${errorMessage}`,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (ipAddress) {
      navigator.clipboard.writeText(ipAddress);
      toast({
        title: 'Copied!',
        description: 'IP address has been copied to your clipboard.',
      });
    }
  };

  return (
    <div className="container mx-auto py-8">
      <div className="grid gap-8">
        <Card>
            <CardHeader>
            <CardTitle>System Settings</CardTitle>
            <CardDescription>Configure system settings and preferences.</CardDescription>
            </CardHeader>
            <CardContent>
            <p className="text-muted-foreground">Application settings and customization options will be available here.</p>
            {/* Placeholder for various settings panels */}
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <CardTitle>Database IP Whitelisting</CardTitle>
                </div>
                <CardDescription>
                    To connect to your managed database (e.g., MongoDB Atlas), you may need to add your current IP address to its list of allowed connections.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p>Click the button below to detect the public IP address your requests are coming from.</p>
                {ipAddress && (
                    <div className="flex items-center justify-between p-3 bg-muted rounded-md border">
                        <code className="text-lg font-mono text-primary">{ipAddress}</code>
                        <Button variant="ghost" size="icon" onClick={handleCopyToClipboard}>
                            <Copy className="h-5 w-5" />
                            <span className="sr-only">Copy IP Address</span>
                        </Button>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                <Button onClick={handleFetchIp} disabled={isLoading}>
                    {isLoading ? 'Detecting...' : 'Detect My IP Address'}
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
