'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from '@/hooks/use-toast';
import { ShieldCheck, Copy, Loader2 } from 'lucide-react';

export default function IpAddressPage() {
  const [ipAddress, setIpAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFetchIp = async () => {
    setIsLoading(true);
    setIpAddress(null);
    try {
      const response = await fetch('/api/ip');
      const data = await response.json();
      if (response.ok && data.ip) {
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
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
       <div className="container mx-auto px-4 max-w-2xl">
         <Card className="bg-gray-900 border-gray-700 text-white">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <CardTitle>Detect Application IP Address</CardTitle>
                </div>
                <CardDescription className="text-gray-400">
                    Use this tool to find the public IP address of your application. You need to add this IP to your database's (e.g., MongoDB Atlas) list of allowed connections to enable registration and login.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p>Click the button below to detect the IP address your application is using to connect to external services.</p>
                {ipAddress && (
                    <div className="flex items-center justify-between p-3 bg-muted rounded-md border border-gray-600">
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
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Detecting...
                        </>
                    ) : 'Detect My IP Address'}
                </Button>
            </CardFooter>
        </Card>
       </div>
    </div>
  );
}
